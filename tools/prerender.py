"""Write indexable static pages for every university and country.

The site itself is a single-page app with hash routes (#/university/<id>),
which search engines and link previews do not see. At build time this
module reads the SAME data files the site uses, runs the site's own merge
(UNIPATH.applyLayers in data/registry.js) in a JavaScript engine, and
writes:

    dist/university/<id>/index.html   one page per university
    dist/country/<code>/index.html    one page per country
    dist/sitemap.xml, dist/robots.txt

Each page is the normal site shell (so the app takes over when JavaScript
runs) with its own <title>, meta description, canonical URL and Open Graph
tags, plus the key facts already written into <main> as plain HTML.

No university data is copied by hand: everything comes from data/*.js.
"""
import html
import json
import os
import pathlib
import re
import shutil
import subprocess
import tempfile

# Where the site is published. Set by the build environment:
#   SITE_URL  — full public address, no trailing slash
#   BASE_PATH — path the site lives under ("/" on its own domain,
#               "/unipath/" on a GitHub Pages project site)
SITE_URL = os.environ.get("SITE_URL", "https://unipath-edu.netlify.app").rstrip("/")
BASE = "/" + os.environ.get("BASE_PATH", "/").strip("/") + "/" if os.environ.get("BASE_PATH", "/").strip("/") else "/"
SITE = SITE_URL
# STAGING=1 builds the test copy (branch dev, published under /staging/):
# every page is marked noindex and carries a "test version" bar, and no sitemap is written.
STAGING = os.environ.get("STAGING") == "1"
STAGING_BAR = ('<div role="note" style="background:#b45309;color:#fff;'
               'font:600 13px/1.4 system-ui,sans-serif;text-align:center;padding:6px 12px">'
               'Test version (staging) &mdash; not the public site &middot; Тестовая версия, не основной сайт</div>')


def mark_staging(dist):
    """Mark every HTML page of the test copy: noindex for search engines and a visible bar."""
    n = 0
    for page in dist.rglob("*.html"):
        text = page.read_text(encoding="utf-8")
        if 'name="robots"' not in text:
            text = re.sub(r'(<meta charset="utf-8"\s*/?>)', r'\1\n    <meta name="robots" content="noindex, nofollow">', text, count=1)
        if STAGING_BAR not in text:
            text = re.sub(r'(<body[^>]*>)', lambda m: m.group(1) + STAGING_BAR, text, count=1)
        page.write_text(text, encoding="utf-8")
        n += 1
    return n

DATA_FILES = [
    "data/registry.js",
    "data/countries.js",
    "data/universities.us.js",
    "data/universities.us2.js",
    "data/universities.us3.js",
    "data/universities.us4.js",
    "data/universities.us5.js",
    "data/universities.us6.js",
    "data/universities.us7.js",
    "data/universities.jp.js",
    "data/universities.kr.js",
    "data/universities.uk.js",
    "data/universities.de.js",
    "data/universities.ca.js",
    "data/universities.es.js",
    "data/country.es.js",
    "data/universities.fr.js",
    "data/country.fr.js",
    "data/universities.it.js",
    "data/country.it.js",
    "data/country.cn.js",
    "data/universities.cn.js",
    "data/photos.js",
    "data/admission-profiles.js",
    "data/degrees.js",
    "data/test-policy.js",
    "data/english-details.js",
    "data/requirements.js",
    "data/award-details.js",
]

DISCLAIMER = ("Information on this website is provided for research purposes. University requirements, "
              "deadlines, tuition fees and scholarship policies can change. Always verify important "
              "information on the university’s official website before applying.")

TOEFL_PERIOD = {
    "pre2026": "Tests taken before 21 Jan 2026",
    "post2026": "Tests taken from 21 Jan 2026 (1–6 scale)",
}


# ---------------------------------------------------------------- data ----

def requirements_html(routes):
    """Same evidence as the interactive route block; never fall back to a
    legacy university-wide score when a reviewed route exists."""
    parts = []
    for route in routes:
        eng, academic = route.get("english") or {}, route.get("academic") or {}
        parts.append(f'<h3>{e(route["label"])}</h3>')
        language = {"en":"English", "fr":"French", "de":"German", "ja":"Japanese", "ko":"Korean", "multiple":"Multiple teaching languages", "unknown":"Teaching language not confirmed"}.get(route["language"], "Teaching language not confirmed")
        kind = {"direct":"Direct admission", "foundation":"Foundation", "international-year-one":"International Year One", "degree-with-esl":"Degree with compulsory ESL", "degree-with-conditions":"Degree admission with stated conditions"}.get(route["kind"], "Check the published route")
        parts.append(f'<p>Teaching language: {e(language)} · {e(kind)}</p>')
        parts.append(f'<p>Published scope: {e((route.get("applicability") or {}).get("label"))}</p>')
        if route.get("note"):
            parts.append(f'<p>{e(route["note"])}</p>')
        for name in ["ielts", "toefl"]:
            test = eng.get(name)
            if not test:
                continue
            parts.append(f'<h4>{name.upper()}: {e(test.get("variant") or "")}</h4>')
            if test.get("accepted") is False:
                parts.append('<p>Not accepted for this route</p>')
            elif test.get("accepted") is None:
                parts.append('<p>Acceptance not established for this route</p>')
            if has(test.get("min")):
                parts.append(f'<p>Published minimum: {e(test["min"])}</p>')
            if has(test.get("recommended")):
                parts.append(f'<p>Recommended score: {e(test["recommended"])}. Not an admission cutoff.</p>')
            if test.get("noMinimum"):
                parts.append('<p>Accepted; the university explicitly publishes no numerical minimum.</p>')
            if test.get("sections"):
                parts.append('<p>Section minima: ' + e(" · ".join(f"{k}: {v}" for k,v in test["sections"].items())) + '</p>')
            for scale in test.get("scales") or []:
                label = TOEFL_PERIOD.get(scale.get("period"), "Legacy test scale; new-scale threshold not established")
                parts.append(f'<p>{e(label)}' + (f' · Published minimum: {e(scale["min"])}' if has(scale.get("min")) else "") + (f' · Recommended score: {e(scale["recommended"])}' if has(scale.get("recommended")) else "") + '</p>')
                if scale.get("sections"):
                    parts.append('<p>Section minima: ' + e(" · ".join(f"{k}: {v}" for k,v in scale["sections"].items())) + '</p>')
            if test.get("role") in ["esl-waiver", "ell-placement"]:
                parts.append('<p>These scores concern language-course placement or exemption, not an unrestricted admission minimum.</p>')
            if test.get("note"):
                parts.append(f'<p>{e(test["note"])}</p>')
        for key in ["alternatives", "waiver", "note"]:
            if eng.get(key):
                parts.append(f'<p>{e(eng[key])}</p>')
        for local in route.get("localLanguage") or []:
            parts.append(f'<h4>{e(local["name"])}</h4><p>{e(local["requirement"])}</p>')
        policy = {"required":"SAT or ACT required", "optional":"SAT/ACT optional", "not-used":"SAT/ACT not considered", "not-applicable":"SAT/ACT not part of this route", "conditional":"SAT/ACT depends on applicant qualifications", "required-alternatives":"An academic test is required; alternatives accepted", "accepted":"Academic test acceptance is scoped; obligation not established", "conflict":"Official SAT/ACT sources disagree", "unknown":"SAT/ACT policy not established"}.get(academic.get("satPolicy"), "SAT/ACT policy not established")
        parts.append('<h4>Academic entry requirements for this route</h4>')
        if academic.get("entryRequirements"):
            parts.append(f'<p>{e(academic["entryRequirements"])}</p>')
        parts.append(f'<p>{e(policy)}</p>')
        parts.append(f'<p>Published scope: {e((academic.get("applicability") or route.get("applicability") or {}).get("label"))}</p>')
        if academic.get("note"):
            parts.append(f'<p>{e(academic["note"])}</p>')
        for doc in route.get("documents") or []:
            parts.append(f'<p>{e(doc)}</p>')
        for source in route.get("sources") or []:
            parts.append(f'<p><a href="{e(source["url"])}" rel="noopener">{e(source["label"])}</a> · Checked {e(source["verified"])}</p>')
    return "".join(parts)


def load_data(root: pathlib.Path):
    """Evaluate the data files and return the merged database as a dict.

    Uses Node.js when available (Netlify's build image has it) and falls back
    to macOS JavaScriptCore (osascript) for local builds. Returns None if no
    JavaScript engine is available — the build then skips the static pages.
    """
    src = "var window = {};\n" + "\n".join((root / f).read_text(encoding="utf-8") for f in DATA_FILES)
    src += """
window.UNIPATH.applyLayers();
var __out = JSON.stringify({ countries: window.UNIPATH.countries,
  universities: window.UNIPATH.universities, fields: window.UNIPATH.fields });
"""
    engines = []
    if shutil.which("node"):
        engines.append(("node", src + "process.stdout.write(__out);\n", ["node"]))
    if shutil.which("osascript"):
        engines.append(("osascript", src + "__out;\n", ["osascript", "-l", "JavaScript"]))
    for name, program, cmd in engines:
        with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as tmp:
            tmp.write(program)
        try:
            res = subprocess.run(cmd + [tmp.name], capture_output=True, timeout=120)
            if res.returncode == 0 and res.stdout.strip():
                return json.loads(res.stdout.decode("utf-8"))
            print(f"prerender: {name} failed: {res.stderr.decode('utf-8', 'replace')[:300]}")
        finally:
            pathlib.Path(tmp.name).unlink(missing_ok=True)
    return None


# ------------------------------------------------------------- helpers ----

def e(value) -> str:
    """Escape any value for HTML text or attributes."""
    return html.escape("" if value is None else str(value), quote=True)


def has(value) -> bool:
    if value is None or value == "":
        return False
    if isinstance(value, (list, dict)) and not value:
        return False
    return True


def money(amount, currency):
    sym = {"USD": "$", "CAD": "C$", "JPY": "¥", "KRW": "₩", "GBP": "£", "EUR": "€", "CNY": "CN¥"}.get(currency, "")
    if isinstance(amount, float) and not amount.is_integer():
        return f"{sym}{amount:,.2f}"
    return f"{sym}{int(amount):,}"


def score_parts(x, lowest=False):
    parts = []
    if has(x.get("min")):
        parts.append(("lowest minimum " if lowest else "minimum ") + str(x["min"]))
    if has(x.get("recommended")):
        parts.append("recommended " + str(x["recommended"]))
    return ", ".join(parts)


def english_lines(t, name):
    """Plain-text lines for one English test — mirrors the site's display."""
    if not t:
        return []
    if t.get('status') == 'conflict' and not t.get('scales'):
        return ['Conflicting official requirements']
    if t.get("varies") and t.get('status') != 'conflict':
        out = ["Depends on applicant group" if t.get("variesBy") == "applicant" else "Varies by programme"]
        if has(t.get("min")):
            out.append(f"University-wide minimum: {float(t['min']):.1f}")
        if not t.get("profiles"):
            out.append("The level is published on each programme page.")
        for p in t.get("profiles") or []:
            bits = [p.get("name", "")]
            if has(p.get("overall")):
                ov = p["overall"]
                ov = f"{ov:.1f}" if isinstance(ov, (int, float)) and ov < 10 else str(ov)
                bits.append(("competitive level " if p.get("kind") == "competitive" else "overall ") + ov)
            bits.append(p["sections"] if has(p.get("sections")) else "sections not stated by the university")
            if has(p.get("scope")):
                bits.append(f"applies to: {p['scope']}")
            if has(p.get("verified")):
                bits.append(f"checked {p['verified']}")
            out.append(" — ".join(b for b in bits if b))
        return out
    if t.get("scales"):
        out = []
        for sc in t["scales"]:
            label = TOEFL_PERIOD.get(sc.get("period"), sc.get("period"))
            if sc.get('status') == 'conflict':
                out.append(f'{label}: Conflicting official requirements')
            elif sc.get("accepted") is False:
                out.append(f"{label}: not accepted")
            else:
                out.append(f"{label}: {score_parts(sc, t.get('lowestLevel')) or 'not published'}")
        return out
    one = score_parts(t, t.get("lowestLevel"))
    if one:
        return [one[0].upper() + one[1:]]

    status = t.get("status")
    if t.get("accepted") is False or status == "not-accepted":
        return ["Not accepted"]
    return [{"no-minimum": "Accepted — no minimum stated by the university",
             "not-required": "Not required"}.get(status, "Not checked")]


def sat_label(u):
    t = (u.get("academics") or {}).get("sat") or {}
    if t.get("label"):
        return t["label"]
    return {"required": "SAT/ACT required",
            "required-alternatives": "Testing required — alternatives to SAT/ACT accepted",
            "optional": "Test-optional", "accepted": "SAT/ACT accepted — requirement not confirmed",
            "not-used": "SAT/ACT not used",
            "not-applicable": "SAT/ACT not part of this admission route"}.get(t.get("policy"), "SAT/ACT policy not checked")


def sat_stats_line(u) -> str:
    """Official SAT figures, labelled by the sample the source reports on.
    A range is never presented as an average."""
    st = u.get("stats") or {}
    o = st.get("official") or {}
    sat = o.get("sat") or {}
    if o.get("satNotPublished"):
        return "Not published by the university"
    if not sat:
        return ""
    bits = []
    if has(sat.get("mean")):
        bits.append(f"average {e(sat['mean'])}")
    comp = sat.get("composite")
    if comp:
        bits.append(f"median {e(comp[1])}")
        bits.append(f"middle 50% {e(comp[0])}–{e(comp[2])}")
    elif sat.get("rw") and sat.get("math"):
        bits.append(f"sections only: Reading and Writing {e(sat['rw'][0])}–{e(sat['rw'][2])}, "
                    f"Math {e(sat['math'][0])}–{e(sat['math'][2])} (middle 50%)")
    if not bits:
        return ""
    who = {"enrolled": "enrolled first-year students", "admitted": "admitted students"}.get(
        sat.get("cohort"), "students (sample not stated)")
    meta = [e(sat.get("term") or st.get("term") or "Year not stated"), who]
    if sat.get("submittersOnly"):
        meta.append("only students who submitted scores" + (f" ({e(sat['submitted'])} of the class)" if has(sat.get("submitted")) else ""))
    src = sat.get("source") or st.get("source")
    out = " · ".join(bits) + "<br><small>" + " · ".join(meta)
    if src:
        out += f' · <a href="{e(src.get("url"))}" rel="noopener">{e(src.get("label"))}</a>'
    return out + "</small>"


def fee_text(u):
    fee = (u.get("admissions") or {}).get("applicationFee") or {}
    if fee.get("amount") == 0:
        return "No application fee"
    if has(fee.get("amount")):
        return money(fee["amount"], fee.get("currency") or "USD")
    return "Not checked — see the official source"


# Link preview (Telegram, WhatsApp, Instagram, Facebook) for pages without a
# campus photo: the home page, country pages and universities with no photo.
# Source: tools/og_image.html (1200x630).
SHARE_IMAGE = f"{SITE}/assets/img/og-share.png"
SHARE_IMAGE_ALT = "UniAtlas — universities, scholarships and admission deadlines abroad"


def share_tags(image=None):
    """og:image and the large-card hint; the generic picture when there is no photo."""
    if image:
        return [f'<meta property="og:image" content="{e(image)}">',
                '<meta name="twitter:card" content="summary_large_image">']
    return [f'<meta property="og:image" content="{e(SHARE_IMAGE)}">',
            '<meta property="og:image:width" content="1200">',
            '<meta property="og:image:height" content="630">',
            f'<meta property="og:image:alt" content="{e(SHARE_IMAGE_ALT)}">',
            '<meta name="twitter:card" content="summary_large_image">']


def head_tags(title, description, url, image=None, og_type="website"):
    tags = [
        f"<title>{e(title)}</title>",
        f'<meta name="description" content="{e(description)}">',
        f'<link rel="canonical" href="{e(url)}">',
        f'<meta property="og:type" content="{e(og_type)}">',
        f'<meta property="og:site_name" content="UniAtlas">',
        f'<meta property="og:title" content="{e(title)}">',
        f'<meta property="og:description" content="{e(description)}">',
        f'<meta property="og:url" content="{e(url)}">',
    ] + share_tags(image)
    return "\n".join(tags)



CURRENCY_SYMBOL = {"USD": "$", "CAD": "C$", "JPY": "¥", "KRW": "₩", "GBP": "£", "EUR": "€", "CNY": "CN¥"}


def money(amount, currency):
    """Format a number the way assets/js/app.js formats it."""
    sym = CURRENCY_SYMBOL.get(currency or "", "")
    return f"{sym}{amount:,.0f}" if sym else f"{amount:,.0f} {currency or ''}".strip()


def tuition_text(u):
    """The tuition figure only — never a total or a comprehensive fee."""
    bd = ((u.get("costs") or {}).get("breakdown")) or {}
    if has(bd.get("tuitionText")):
        return bd["tuitionText"]
    if isinstance(bd.get("tuition"), (int, float)):
        return "No tuition fee" if bd["tuition"] == 0 else money(bd["tuition"], (u.get("costs") or {}).get("currency"))
    return None

def tuition_label(costs):
    """Same rule as tuitionLabel() in assets/js/app.js."""
    bd = costs.get("breakdown") or {}
    if bd.get("tuitionLabel"):
        return bd["tuitionLabel"]
    for item in costs.get("items") or []:
        if isinstance(bd.get("tuition"), (int, float)) and item.get("amount") == bd.get("tuition"):
            label = item.get("label") or ""
            if re.search(r"\bfees\b", label, re.I) and not re.search(r"fees included|no fees", label, re.I):
                return "Tuition and fees"
            return "Tuition"
    return "Tuition"


def shell(template: str, head: str, main_html: str) -> str:
    """Put page-specific head tags and prerendered content into the site shell."""
    page = template
    # Drop the generic tags the page overrides.
    page = re.sub(r"<title>.*?</title>\n?", "", page, flags=re.S)
    # The shell writes these tags over several lines, so the match must span newlines.
    page = re.sub(r'\s*<meta\s+(name="description"|name="twitter:[a-z_]+"|property="og:[a-z_:]+")[^>]*?/?>', "", page, flags=re.S)
    # Pages live at /university/<id>/, so every local file must be requested
    # from the site root. The meta tag tells the app it is on such a page
    # (photo paths from data/photos.js and #/ links are then made root-based).
    page = re.sub(r'(src|href)="(assets|data)/', r'\1="' + BASE + r'\2/', page)
    charset = re.search(r'<meta\s+charset="utf-8"\s*/?>', page)
    if not charset:
        raise SystemExit('prerender: charset meta not found in index.html — the head anchor changed')
    page = (page[:charset.end()] + '\n<meta name="unipath-root" content="' + BASE + '">\n' + head
            + page[charset.end():])
    # The shell's <main> holds a short loading line until the app renders;
    # a prerendered page replaces it with the real content.
    page = re.sub(r'<main id="main">.*?</main>', lambda _: f'<main id="main">{main_html}</main>', page, count=1, flags=re.S)
    return page


# ---------------------------------------------------------------- pages ----

def university_page(u, country, fields):
    url = f"{SITE}/university/{u['id']}/"
    c_name = country.get("name", "")
    title = f"{u['name']} — admissions, costs & scholarships for international students | UniAtlas"
    description = (f"{u['name']} ({u.get('city', '')}, {c_name}): admission requirements, English scores, "
                   f"costs, deadlines and scholarships for international undergraduates, from official sources. "
                   f"Last verified {u.get('lastVerified', '')}.")
    photo = (u.get("photos") or {}).get("main")
    image = f"{SITE}/{photo}" if photo else None

    adm = u.get("admissions") or {}
    eng = u.get("english") or {}
    costs = u.get("costs") or {}
    sch = u.get("scholarships") or {}
    fr = sch.get("fullRide") or {}
    need = sch.get("needBased") or {}

    rows = []
    def row(label, value_html):
        rows.append(f"<div><dt>{e(label)}</dt><dd>{value_html}</dd></div>")

    degree_names = {"associate": "Associate degree (2 years)", "certificate": "Certificate", "bachelor": "Bachelor’s degree"}
    row("Degrees offered", e(", ".join(degree_names.get(d, d) for d in (u.get("degrees") or ["bachelor"]))))
    if u.get("institutionKind") == "community-college":
        has_bachelor = "bachelor" in (u.get("degrees") or [])
        if has_bachelor:
            row("Route", "A community college: mainly associate degrees and certificates, and its catalogue also lists a small number "
                         "of bachelor’s programmes. Most international students still study for two years and then apply to transfer; "
                         "transfer is not guaranteed.")
        else:
            row("Route", "A community college: associate degrees and certificates; no bachelor’s programme was found in its catalogue "
                         "when this profile was checked. A bachelor’s degree then needs a later transfer to a four-year institution, "
                         "which is not guaranteed.")
        bps = u.get("bachelorPrograms") or []
        if bps:
            intl = {"open": "The college states that international (F-1) students can enter these programmes.",
                    "restricted": "The college restricts some or all of these programmes for international (F-1) students."}.get(
                        u.get("bachelorIntl"), "The college does not say whether international (F-1) students can enter these programmes.")
            row("Bachelor’s programmes in the catalogue", e("; ".join(b.get("name", "") for b in bps)) + "<br>" + e(intl))
        ccx = u.get("communityCollege") or {}
        for key, label in (("route", "Route for international applicants"), ("housing", "Housing"),
                           ("transfer", "Transfer to a university"), ("work", "Study and work rules")):
            if ccx.get(key):
                row(label, e(ccx[key]))

    # Tuition, charges billed by the university and a full cost of attendance
    # are different figures, so each is written out separately, exactly as the
    # app shows them.
    bd = costs.get("breakdown") or {}
    year_note = (f" <span class=\"small muted\">({e(costs.get('academicYear'))})</span>"
                 if has(costs.get("academicYear")) else "")
    per = " per semester" if bd.get("period") == "semester" else " per year"
    if has(bd.get("tuitionText")):
        row(tuition_label(costs), e(bd["tuitionText"]) + year_note)
    elif isinstance(bd.get("tuition"), (int, float)):
        row(tuition_label(costs), ("No tuition fee" if bd["tuition"] == 0
                        else e(money(bd["tuition"], costs.get("currency"))) + per) + year_note)
    if isinstance(bd.get("billed"), (int, float)):
        row("Comprehensive fee" if bd.get("comprehensive") else "Billed by the university",
            e(money(bd["billed"], costs.get("currency"))))
    if has(bd.get("budgetText")):
        row("Full budget (cost of attendance)", e(bd["budgetText"]))
    elif isinstance(bd.get("budget"), (int, float)):
        row("Full budget (cost of attendance)", e(money(bd["budget"], costs.get("currency"))))
    if has(bd.get("includes")):
        row("What the figures cover", e(bd["includes"]))
    # Required costs the university leaves out of its published total.
    for x in (costs.get("extras") or []):
        if x.get("required") and isinstance(x.get("amount"), (int, float)):
            row("Required and not included in the published total",
                e(x.get("label")) + ": " + e(money(x["amount"], costs.get("currency")))
                + ((" — " + e(x["condition"])) if x.get("condition") else ""))
    deadlines = adm.get("deadlines") or []
    if deadlines:
        STATUS = {"confirmed": "confirmed for this cycle", "previous-cycle": "previous cycle \u2014 not yet republished"}
        APP = {"ED", "ED2", "EA", "REA", "RD", "rolling", "priority", "ucas-main", "ucas-october",
               "round-1", "round-2", "round-3", "round", "application-window", "intake"}
        def one(d):
            text = d.get("displayDate") or d.get("date") or ""
            term = f" ({e(d['entryTerm'])} {e(d.get('entryYear') or '')})".replace(" )", ")") if d.get("entryTerm") else ""
            status = STATUS.get(d.get("status"), "not confirmed for this cycle")
            return f"{e(d.get('name'))}{term}: <strong>{e(text)}</strong> \u2014 {status}"
        apps = [d for d in deadlines if not d.get("kind") or d.get("kind") in APP]
        others = [d for d in deadlines if d.get("kind") and d.get("kind") not in APP]
        if apps:
            row("Application deadlines", "<br>".join(one(d) for d in apps))
        if others:
            row("Other dates in the cycle", "<br>".join(one(d) for d in others))
    row("Application fee", e(fee_text(u)))
    if u.get("admissionRequirements"):
        row("Admission requirements by route", requirements_html(u["admissionRequirements"]))
    else:
        for key, name in (("ielts", "IELTS"), ("toefl", "TOEFL"), ("duolingo", "Duolingo English Test")):
            lines = english_lines(eng.get(key), name)
            if lines:
                test_note = (eng.get(key) or {}).get("note")
                if has(test_note) and test_note != eng.get("note"):
                    lines.append(test_note)
                row(name, "<br>".join(e(x) for x in lines))
        for key, label in (("note", "Notes"), ("waiver", "Waiver / exemption"),
                           ("conditional", "Conditional admission"), ("detailsNote", "Also stated")):
            if has(eng.get(key)):
                row(label, e(eng[key]))
        if eng.get("detailsSource"):
            row("Test versions and conditions", f'<a href="{e(eng["detailsSource"])}" rel="noopener">Official page ↗</a>' +
                (f' — {e(eng["detailsVerified"])}' if eng.get("detailsVerified") else ""))
        row("SAT / ACT", e(sat_label(u)))
    sat_stats = sat_stats_line(u)
    if sat_stats:
        row("SAT statistics", sat_stats)
    if fr.get("available") is True:
        who = " — open to international students" if fr.get("internationalEligible") is True else ""
        cov = fr.get("covers") or {}
        if fr.get("status") == "conflict":
            kind = "Official sources conflict — award coverage"
        elif cov.get("tuition") is True and cov.get("housing") is True and cov.get("meals") is True:
            kind = "Full ride: tuition, housing and meals"
        elif cov.get("tuition") is True and cov.get("stipend") is True:
            kind = "Full tuition + living stipend"
        elif cov.get("tuition") is True:
            kind = "Full tuition only"
        else:
            kind = "Full funding possible — coverage not itemised"
        row("Largest award", e(kind) + e(who))
    row("Need-based aid for internationals",
        "Yes" if need.get("availableToInternational") is True else "No" if need.get("availableToInternational") is False else "Not confirmed")

    merit = sch.get("merit") or []
    scholarships = ""
    if merit:
        scholarships = "<h2>Scholarships</h2><ul>" + "".join(
            f"<li><strong>{e(m.get('name'))}</strong>" + (f" — {e(m.get('amount'))}" if has(m.get("amount")) else "") + "</li>"
            for m in merit) + "</ul>"
    if has(fr.get("note")):
        scholarships += f"<p>{e(fr['note'])}</p>"

    labels = {f["id"]: f["label"] for f in fields}
    programs = ""
    if u.get("programs"):
        programs = ("<h2>Undergraduate programs</h2><p><strong>All undergraduate fields:</strong> "
                    + e(", ".join(labels.get(p, p) for p in u["programs"])) + "</p>")
        en = u.get("englishTaughtPrograms") or []
        if en:
            programs += "<p><strong>Available fully in English:</strong> " + e(", ".join(labels.get(p, p) for p in en)) + "</p>"
        elif u.get("englishTaught") is True:
            programs += "<p><strong>Available fully in English:</strong> not checked \u2014 see the official programme list.</p>"
        if has(u.get("programNote")):
            programs += f"<p>{e(u['programNote'])}</p>"
        deg = u.get("degreesByArea")
        if deg:
            programs += ("<p>Field areas are checked against bachelor\u2019s degrees conferred in "
                         + e(deg["period"]) + " \u2014 <a href=\"" + e(deg["source"]["url"]) + "\" rel=\"noopener\">"
                         + e(deg["source"]["label"]) + "</a>, checked " + e(deg["checked"]) + ".</p>")
        dropped = [labels.get(p, p) for p in (u.get("fieldsDropped") or [])]
        if dropped:
            programs += ("<p>Not used as a field area here, because no bachelor\u2019s degrees are reported in it: "
                         + e(", ".join(dropped)) + ".</p>")

    links = u.get("links") or {}
    apply_links = [(k, v) for k, v in (("Official website", links.get("website")), ("Admissions", links.get("admissions")),
                                       ("International applicants", links.get("internationalAdmissions")),
                                       ("Application portal", links.get("applicationPortal")),
                                       ("Tuition and costs", links.get("cost"))) if has(v)]
    apply_html = ("<h2>Apply and learn more</h2><ul>" + "".join(
        f'<li><a href="{e(v)}" rel="noopener">{e(k)}</a></li>' for k, v in apply_links) + "</ul>") if apply_links else ""

    sources = u.get("sources") or []
    sources_html = ("<h2>Sources</h2><ul>" + "".join(
        f'<li><a href="{e(s.get("url"))}" rel="noopener">{e(s.get("label"))}</a></li>' for s in sources) + "</ul>") if sources else ""

    where = ", ".join(x for x in (u.get("city"), u.get("region"), c_name) if x)
    facts = " · ".join(x for x in (where, f"Founded {u['founded']}" if u.get("founded") else "", u.get("type")) if x)
    main_html = (
        '<section class="section"><div class="wrap">'
        f'<p class="small"><a href="{BASE}">Home</a> › <a href="{BASE}country/{e(u["country"])}/">{e(c_name)}</a> › {e(u["name"])}</p>'
        f"<h1>{e(u['name'])}</h1>"
        f'<p class="muted">{e(facts)}</p>'
        f"<p>{e(u.get('description'))}</p>"
        f"<h2>Key facts for international applicants</h2><dl class=\"deflist\">{''.join(rows)}</dl>"
        f"{scholarships}{programs}{apply_html}{sources_html}"
        f'<p class="small muted">Last verified: {e(u.get("lastVerified"))}. {e(DISCLAIMER)}</p>'
        f'<p><a href="{BASE}#/university/{e(u["id"])}">Open the full interactive profile</a></p>'
        "</div></section>"
    )
    return url, head_tags(title, description, url, image, "article"), main_html


def country_page(c, unis):
    url = f"{SITE}/country/{c['code']}/"
    title = f"Study in {c['name']} as an international student — universities & scholarships | UniAtlas"
    description = f"{c['name']}: {c.get('tagline', '')} Compare {len(unis)} universities and colleges, costs, deadlines and scholarships from official sources."
    items = "".join(
        f'<li><a href="{BASE}university/{e(u["id"])}/">{e(u["name"])}</a> — {e(u.get("city"))}'
        + (f" · {e(tuition_text(u))}" if tuition_text(u) else "") + "</li>"
        for u in unis)
    notes = "".join(f"<li>{e(n)}</li>" for n in c.get("notes") or [])
    sources = "".join(f'<li><a href="{e(s.get("url"))}" rel="noopener">{e(s.get("label"))}</a></li>' for s in c.get("sources") or [])
    main_html = (
        '<section class="section"><div class="wrap">'
        f'<p class="small"><a href="{BASE}">Home</a> › {e(c["name"])}</p>'
        f"<h1>{e(c.get('flag'))} {e(c['name'])}</h1>"
        f"<p>{e(c.get('tagline'))}</p><p>{e(c.get('overview'))}</p>"
        f"<h2>How applications work</h2><p>{e(c.get('applicationInfo'))}</p>"
        f"<h2>Universities &amp; colleges</h2><ul>{items}</ul>"
        + (f"<h2>Good to know</h2><ul>{notes}</ul>" if notes else "")
        + (f"<h2>Sources</h2><ul>{sources}</ul>" if sources else "")
        + f'<p class="small muted">{e(DISCLAIMER)}</p>'
        "</div></section>"
    )
    return url, head_tags(title, description, url), main_html


# ---------------------------------------------------------------- build ----

def build(root: pathlib.Path, dist: pathlib.Path) -> int:
    # The built home page is the shell: it already loads data/summary.js, so static
    # pages fetch only the records of their own country (assets/js/data-loader.js).
    shell_src = dist / "index.html" if (dist / "index.html").exists() else root / "index.html"
    template = shell_src.read_text(encoding="utf-8")
    db = load_data(root)
    urls = [f"{SITE}/"]
    written = 0
    if db is None:
        print("prerender: no JavaScript engine found (node or osascript) — static pages skipped")
    else:
        countries = {c["code"]: c for c in db["countries"]}
        for u in db["universities"]:
            url, head, main_html = university_page(u, countries.get(u["country"], {}), db["fields"])
            out = dist / "university" / u["id"] / "index.html"
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(shell(template, head, main_html), encoding="utf-8")
            urls.append(url)
            written += 1
        for c in db["countries"]:
            unis = [u for u in db["universities"] if u["country"] == c["code"]]
            url, head, main_html = country_page(c, unis)
            out = dist / "country" / c["code"] / "index.html"
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(shell(template, head, main_html), encoding="utf-8")
            urls.append(url)
            written += 1
        # The home page gets its canonical URL too.
        home = dist / "index.html"
        text = home.read_text(encoding="utf-8")
        charset = re.search(r'<meta charset="utf-8"\s*/?>', text)
        if not charset:
            raise SystemExit("prerender: index.html has no <meta charset> to anchor the canonical link")
        if 'rel="canonical"' not in text:
            text = text[:charset.end()] + f'\n    <link rel="canonical" href="{SITE}/">' + text[charset.end():]
        # Site name for search results: Google shows "UniAtlas" instead of the bare domain
        # when the home page declares it (schema.org WebSite).
        if '"@type": "WebSite"' not in text:
            ld = ('<script type="application/ld+json">{"@context": "https://schema.org", "@type": "WebSite", '
                  f'"name": "UniAtlas", "alternateName": "UniAtlas.college", "url": "{e(SITE)}/"}}</script>')
            charset = re.search(r'<meta charset="utf-8"\s*/?>', text)
            text = text[:charset.end()] + "\n    " + ld + text[charset.end():]
        # Link preview of the home page: address, site name and the share picture.
        if 'property="og:image"' not in text:
            extra = [f'<meta property="og:url" content="{e(SITE)}/">',
                     '<meta property="og:site_name" content="UniAtlas">'] + share_tags()
            charset = re.search(r'<meta charset="utf-8"\s*/?>', text)
            text = text[:charset.end()] + "".join("\n    " + t for t in extra) + text[charset.end():]
        home.write_text(text, encoding="utf-8")

    if STAGING:
        (dist / "robots.txt").write_text("User-agent: *\nDisallow: /\n", encoding="utf-8")
        print(f"prerender: staging copy, {mark_staging(dist)} pages marked noindex")
        return written
    (dist / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"  <url><loc>{e(x)}</loc></url>\n" for x in urls) + "</urlset>\n", encoding="utf-8")
    (dist / "robots.txt").write_text(f"User-agent: *\nAllow: {BASE}\n\nSitemap: {SITE}/sitemap.xml\n", encoding="utf-8")
    return written
