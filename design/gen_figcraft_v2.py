#!/usr/bin/env python3
"""Generate figcraft-cli run scripts for Fie Pa Homes v2 design.
Chunks: 1 tokens+homepage top/hero, 2 areas+listings+types, 3 stats+agents+services,
4 blog+alerts+footer, 5 detail/admin/listing-card frames.
Run: python3 gen_figcraft_v2.py -> writes steps1..5.jsonl in design/
Then: figcraft-cli run stepsN.jsonl --in/--out fie-pa-homes-v2.figcraft
"""
import json, os

BASE = "/home/hatch/workspace/fie-pa-homes"
PH = os.path.join(BASE, "photos")
DESIGN = os.path.join(BASE, "design")

BRAND = "#0C3B2E"; BRAND_D = "#082A20"; GOLD = "#C9A227"; GOLD_SOFT = "#E9C96F"
GOLD_DEEP = "#8A6D1B"; INK = "#14201B"; MUTED = "#5A6B62"; PAPER = "#FFFFFF"
CREAM = "#FAF7F1"; BORDER = "#E7E1D6"; FIELD = "#F1EDE4"; SUCCESS = "#15803D"
SUCCESS_BG = "#E7F2EA"; WARN_BG = "#FBF3D9"

def img(pid):
    return os.path.join(PH, "fph_hero_106399.jpg" if pid == "hero" else f"fph_{pid}.jpg")

def T(parent, text, x, y, w, size, fill=INK, family="Jost", style="Regular", h=None, align="left", ls=None, lh=None):
    p = {"fontFamily": family, "fontSize": size, "fontStyle": style, "fill": fill,
         "textAlign": align}
    if lh: p["lineHeight"] = lh
    if ls is not None: p["letterSpacing"] = ls
    st = {"command": "node.create", "params": {"type": "text", "parent": parent,
          "x": x, "y": y, "width": w, "text": text, "props": p}}
    if h: st["params"]["height"] = h
    return st

def R(parent, name, x, y, w, h, fill=None, radius=None, stroke=None, sw=1, opacity=None):
    p = {}
    if fill: p["fill"] = fill
    if radius is not None: p["cornerRadius"] = radius
    if stroke: p["stroke"] = stroke; p["strokeWeight"] = sw
    if opacity is not None: p["opacity"] = opacity
    return {"command": "node.create", "params": {"type": "rectangle", "parent": parent,
            "name": name, "x": x, "y": y, "width": w, "height": h, "props": p}}

def F(parent, name, x, y, w, h, fill=None, layout=None, gap=None, pad=None,
      radius=None, stroke=None, sw=1, main=None, cross=None, as_=None, shadow=None,
      sh=None, sv=None, absolute=False):
    p = {}
    if fill: p["fill"] = fill
    if layout: p["layout"] = layout
    if gap is not None: p["gap"] = gap
    if pad is not None: p["padding"] = pad
    if radius is not None: p["cornerRadius"] = radius
    if stroke: p["stroke"] = stroke; p["strokeWeight"] = sw
    if main: p["mainAlign"] = main
    if cross: p["crossAlign"] = cross
    if shadow: p["effects"] = shadow
    if sh: p["sizingH"] = sh
    if sv: p["sizingV"] = sv
    if absolute: p["absolute"] = True
    st = {"command": "node.create", "params": {"type": "frame", "parent": parent,
          "name": name, "x": x, "y": y, "width": w, "height": h, "props": p}}
    if as_: st["as"] = as_
    return st

def IMG(parent, path, x, y, w, h, as_=None, name="Image"):
    st = {"command": "image.place", "params": {"path": path, "parent": parent,
          "x": x, "y": y, "width": w, "height": h, "mode": "crop", "name": name}}
    if as_: st["as"] = as_
    return st

def REF(n): return {"$ref": n}

def section_title(parent, y, eyebrow, title, sub):
    s = []
    s.append(T(parent, eyebrow, 80, y, 1280, 13, GOLD_DEEP, "Jost", "Bold", ls=2))
    s.append(T(parent, title, 80, y + 22, 1280, 32, INK, "Marcellus", "Regular"))
    s.append(T(parent, sub, 80, y + 66, 1280, 16, MUTED, "Jost", "Regular"))
    return s

SHADOW = [{"type": "dropShadow", "color": "#00000026", "offset": [0, 8], "radius": 24}]
SHADOW_SM = [{"type": "dropShadow", "color": "#00000014", "offset": [0, 4], "radius": 16}]

# ---------------- CHUNK 1: file, tokens, homepage frame, topbar, header, hero ----------------
steps1 = []
steps1.append({"command": "file.new", "params": {"name": "Fie Pa Homes v2"}})
steps1.append({"command": "variable.createCollection",
               "params": {"name": "Fie Pa", "modes": ["Light", "Dark"]}})
TOKENS = [
    ("color/brand", BRAND, BRAND), ("color/brand-dark", BRAND_D, BRAND_D),
    ("color/gold", GOLD, GOLD), ("color/gold-soft", GOLD_SOFT, GOLD_SOFT),
    ("color/gold-deep", GOLD_DEEP, GOLD_DEEP), ("color/ink", INK, "#F1F3F5"),
    ("color/muted", MUTED, "#9AA8A0"), ("color/paper", PAPER, "#16181D"),
    ("color/cream", CREAM, "#1C1F1C"), ("color/border", BORDER, "#2A2E2A"),
    ("color/field", FIELD, "#232823"), ("color/success", SUCCESS, SUCCESS),
    ("color/success-bg", SUCCESS_BG, "#12261A"), ("color/warning-bg", WARN_BG, "#2A2410"),
]
for name, light, dark in TOKENS:
    steps1.append({"command": "variable.create", "params": {
        "collection": "Fie Pa", "name": name, "type": "color",
        "values": {"Light": light, "Dark": dark}}})
steps1.append({"command": "variable.create", "params": {
    "collection": "Fie Pa", "name": "radius/card", "type": "number", "value": 16}})
steps1.append({"command": "variable.create", "params": {
    "collection": "Fie Pa", "name": "radius/pill", "type": "number", "value": 999}})

# Homepage frame 1440 x 4400, no auto layout (sections at explicit y)
steps1.append({"command": "frame.create", "as": "home",
               "params": {"x": 0, "y": 0, "width": 1440, "height": 4500,
                          "name": "Homepage", "props": {"fill": PAPER}}})

# --- Top bar (y 0..40) ---
steps1.append(F(REF("home"), "Top bar", 0, 0, 1440, 40, fill=BRAND_D, layout="horizontal",
                gap=24, pad=[10, 80, 10, 80], cross="center", as_="topbar"))
steps1.append(T(REF("topbar"), "Accra · Ghana", 0, 0, 200, 13, GOLD_SOFT, "Jost", "Regular"))
steps1.append(T(REF("topbar"), "Mon–Sat, 8:00–18:00", 0, 0, 200, 13, "#FFFFFF", "Jost", "Regular"))
steps1.append(T(REF("topbar"), "Call +233 24 000 0001", 0, 0, 200, 13, "#FFFFFF", "Jost", "Regular"))
steps1.append(T(REF("topbar"), "Login  ·  Sign up", 0, 0, 200, 13, "#FFFFFF", "Jost", "Bold", align="right"))

# --- Header (y 40..116) ---
steps1.append(F(REF("home"), "Header", 0, 40, 1440, 76, fill=PAPER, layout="horizontal",
                gap=16, pad=[16, 80, 16, 80], cross="center", as_="header"))
steps1.append(F(REF("header"), "Logo badge", 0, 0, 44, 44, fill=BRAND, radius=10, as_="badge"))
steps1.append(T(REF("badge"), "FP", 0, 11, 44, 18, "#FFFFFF", "Marcellus", "Regular", align="center"))
steps1.append(T(REF("header"), "Fie Pa", 0, 0, 90, 26, BRAND, "Marcellus", "Regular"))
steps1.append(T(REF("header"), "Buy     Rent     Short Stay     Land     Agents     Blog & Advice",
                0, 0, 560, 15, INK, "Jost", "Regular"))
steps1.append(F(REF("header"), "List Property btn", 0, 0, 150, 44, fill=GOLD, radius=999,
                layout="horizontal", main="center", cross="center", as_="listbtn"))
steps1.append(T(REF("listbtn"), "List Property", 0, 0, 130, 15, INK, "Jost", "Bold", align="center"))
steps1.append(T(REF("header"), "+233 24 000 0001", 0, 0, 150, 15, BRAND, "Jost", "Bold", align="right"))

# --- Hero (y 116..756) ---
steps1.append(F(REF("home"), "Hero", 0, 116, 1440, 640, fill=BRAND_D, as_="hero"))
steps1.append(IMG(REF("hero"), img("hero"), 0, 0, 1440, 640, name="Hero photo"))
steps1.append(R(REF("hero"), "Hero scrim", 0, 0, 1440, 640, fill=BRAND_D, opacity=0.45))
steps1.append(T(REF("hero"), "Find your dream home in Accra", 80, 84, 1000, 56,
                "#FFFFFF", "Marcellus", "Regular", lh="105%"))
steps1.append(T(REF("hero"), "Buy, rent or stay a while — verified homes across Accra, from East Legon to Tse Addo.",
                80, 160, 900, 18, "#FFFFFF", "Jost", "Regular", lh="150%"))
# Search panel
steps1.append(F(REF("hero"), "Search panel", 80, 300, 1280, 260, fill=PAPER, radius=16,
                layout="vertical", gap=16, pad=[24, 24, 24, 24], shadow=SHADOW, as_="panel"))
steps1.append(F(REF("panel"), "Tabs", 0, 0, 1232, 44, layout="horizontal", gap=8, as_="tabs"))
for i, (label, active) in enumerate([("Buy", True), ("Rent", False), ("Short Lease", False), ("Land", False)]):
    fill = BRAND if active else FIELD
    tc = "#FFFFFF" if active else INK
    steps1.append(F(REF("tabs"), f"Tab {label}", 0, 0, 140, 44, fill=fill, radius=999,
                    layout="horizontal", main="center", cross="center", as_=f"tab{i}"))
    steps1.append(T(REF(f"tab{i}"), label, 0, 0, 120, 15, tc, "Jost", "Bold", align="center"))
steps1.append(F(REF("panel"), "Fields", 0, 0, 1232, 96, layout="horizontal", gap=12, as_="fields"))
fields = [("Location / area", "East Legon, Osu, Spintex…"), ("Property type", "House, Apartment, Land…"),
          ("Price range", "GH₵ Min – GH₵ Max"), ("Beds", "Any beds")]
for i, (lab, val) in enumerate(fields):
    steps1.append(F(REF("fields"), f"Field {lab}", 0, 0, 250, 96, fill=FIELD, radius=12,
                    layout="vertical", gap=6, pad=[14, 16, 14, 16], as_=f"fld{i}"))
    steps1.append(T(REF(f"fld{i}"), lab, 0, 0, 218, 12, MUTED, "Jost", "Bold"))
    steps1.append(T(REF(f"fld{i}"), val, 0, 0, 218, 15, INK, "Jost", "Regular"))
steps1.append(F(REF("fields"), "Search btn", 0, 0, 160, 96, fill=BRAND, radius=12,
                layout="horizontal", main="center", cross="center", as_="searchbtn"))
steps1.append(T(REF("searchbtn"), "Search", 0, 0, 120, 16, "#FFFFFF", "Jost", "Bold", align="center"))
steps1.append(T(REF("panel"), "248 homes in Greater Accra  ·  36 in Western  ·  52 in Ashanti",
                0, 0, 1232, 15, MUTED, "Jost", "Regular"))

with open(os.path.join(DESIGN, "steps1.jsonl"), "w") as f:
    for s in steps1:
        f.write(json.dumps(s) + "\n")
print("steps1:", len(steps1))

# ---------------- shared builders ----------------
LISTINGS6 = [
    ("323780", "For Sale", BRAND, "#FFFFFF", "GH₵ 4,850,000", "4-bed detached house with pool and boys' quarters",
     "4 beds · 5 baths · 520 m²", "East Legon", "774909", "Ama Serwaa Mensah"),
    ("323775", "For Rent", GOLD_DEEP, "#FFFFFF", "GH₵ 12,500 / month", "3-bed serviced apartment, Airport City views",
     "3 beds · 2 baths · 180 m²", "Airport Residential", "3785079", "Kwame Osei Boateng"),
    ("259600", "For Sale", BRAND, "#FFFFFF", "GH₵ 6,200,000", "5-bed family house in a gated enclave",
     "5 beds · 6 baths · 640 m²", "Adjiringanor", "774909", "Ama Serwaa Mensah"),
    ("1396132", "For Rent", GOLD_DEEP, "#FFFFFF", "GH₵ 7,800 / month", "2-bed apartment steps from Oxford Street",
     "2 beds · 2 baths · 120 m²", "Osu", "1130626", "Efua Adjei"),
    ("164558", "For Sale", BRAND, "#FFFFFF", "GH₵ 1,950,000", "3-bed townhouse, Spintex Road",
     "3 beds · 3 baths · 240 m²", "Spintex", "3785079", "Kwame Osei Boateng"),
    ("210617", "For Rent", GOLD_DEEP, "#FFFFFF", "GH₵ 15,000 / month", "4-bed house with garden, Dzorwulu",
     "4 beds · 4 baths · 420 m²", "Dzorwulu", "1043471", "Yaw Owusu Danquah"),
]

def listing_card(parent, tag, x, y, photo, badge, badge_fill, badge_tc, price, title, meta, area, agent_photo, agent_name):
    steps = []
    steps.append(F(parent, f"Card {title[:20]}", x, y, 400, 460, fill=PAPER, radius=16,
                   stroke=BORDER, layout="vertical", gap=0, shadow=SHADOW_SM, as_=tag))
    steps.append(F(REF(tag), "Card photo", 0, 0, 400, 240, fill=CREAM, sh="fill", sv="fixed", as_=tag + "_ph"))
    steps.append(IMG(REF(tag + "_ph"), img(photo), 0, 0, 400, 240, name="Listing photo"))
    steps.append(F(REF(tag), "Badge", 0, 0, 110, 30, fill=badge_fill, radius=999,
                   layout="horizontal", main="center", cross="center", absolute=True, as_=tag + "_bd"))
    steps[-1]["params"]["x"] = 12; steps[-1]["params"]["y"] = 12
    steps.append(T(REF(tag + "_bd"), badge, 0, 0, 96, 12, badge_tc, "Jost", "Bold", align="center"))
    steps.append(F(REF(tag), "Card body", 0, 0, 400, 220, layout="vertical", gap=8,
                   pad=[16, 16, 16, 16], sh="fill", as_=tag + "_bd2"))
    steps.append(T(REF(tag + "_bd2"), price, 0, 0, 368, 22, INK, "Jost", "Bold"))
    steps.append(T(REF(tag + "_bd2"), title, 0, 0, 368, 20, INK, "Jost", "Regular", lh="130%"))
    steps.append(T(REF(tag + "_bd2"), meta, 0, 0, 368, 14, MUTED, "Jost", "Regular"))
    steps.append(T(REF(tag + "_bd2"), area + ", Accra", 0, 0, 368, 14, MUTED, "Jost", "Regular"))
    steps.append(R(REF(tag + "_bd2"), "Divider", 0, 0, 368, 1, fill=BORDER))
    steps.append(F(REF(tag + "_bd2"), "Agent row", 0, 0, 368, 32, layout="horizontal",
                   gap=10, cross="center", as_=tag + "_ag"))
    steps.append(F(REF(tag + "_ag"), "Avatar", 0, 0, 32, 32, fill=CREAM, radius=999, as_=tag + "_av"))
    steps.append(IMG(REF(tag + "_av"), img(agent_photo), 0, 0, 32, 32, name="Agent photo"))
    steps.append(T(REF(tag + "_ag"), agent_name, 0, 0, 280, 14, INK, "Jost", "Regular"))
    return steps

def agent_card(parent, tag, x, y, photo, name, role, count, phone):
    steps = []
    steps.append(F(parent, f"Agent {name}", x, y, 296, 372, fill=PAPER, radius=16, stroke=BORDER,
                   layout="vertical", gap=0, shadow=SHADOW_SM, as_=tag))
    steps.append(F(REF(tag), "Agent photo", 0, 0, 296, 240, fill=CREAM, sh="fill", sv="fixed", as_=tag + "_ph"))
    steps.append(IMG(REF(tag + "_ph"), img(photo), 0, 0, 296, 240, name="Agent photo"))
    steps.append(F(REF(tag), "Agent body", 0, 0, 296, 132, layout="vertical", gap=4,
                   pad=[16, 16, 16, 16], sh="fill", as_=tag + "_bd"))
    steps.append(T(REF(tag + "_bd"), name, 0, 0, 264, 18, INK, "Jost", "Bold"))
    steps.append(T(REF(tag + "_bd"), role, 0, 0, 264, 14, MUTED, "Jost", "Regular"))
    steps.append(T(REF(tag + "_bd"), f"{count} listings", 0, 0, 264, 14, GOLD_DEEP, "Jost", "Bold"))
    steps.append(T(REF(tag + "_bd"), phone, 0, 0, 264, 14, INK, "Jost", "Regular"))
    return steps

# ---------------- CHUNK 2: areas, featured listings, property types ----------------
steps2 = []
# Areas y 756..956
steps2.append(F(REF("home"), "Popular areas", 0, 756, 1440, 200, fill=CREAM, as_="areas"))
steps2 += section_title(REF("areas"), 32, "WHERE TO LOOK", "Popular areas in Accra",
                        "Neighbourhoods our buyers and renters ask for most.")
steps2.append(F(REF("areas"), "Area chips", 80, 120, 1280, 44, fill=CREAM, layout="horizontal", gap=12, as_="chips"))
for i, (name, count) in enumerate([("East Legon", 64), ("Airport Residential", 48), ("Osu", 41),
                                    ("Dzorwulu", 33), ("Spintex", 29), ("Adjiringanor", 24), ("Tse Addo", 9)]):
    w = 40 + len(name) * 8 + len(str(count)) * 8
    steps2.append(F(REF("chips"), f"Chip {name}", 0, 0, w, 44, fill=PAPER, radius=999,
                    stroke=BORDER, layout="horizontal", main="center", cross="center", as_=f"chip{i}"))
    steps2.append(T(REF(f"chip{i}"), f"{name} · {count}", 0, 0, w - 16, 14, INK, "Jost", "Regular", align="center"))
# Featured listings y 956..2160
steps2.append(F(REF("home"), "Featured listings", 0, 956, 1440, 1204, fill=PAPER, as_="feat"))
steps2 += section_title(REF("feat"), 32, "FEATURED", "Featured listings",
                        "Hand-picked homes, verified by our agents.")
steps2.append(F(REF("feat"), "Listing tabs", 80, 120, 1280, 44, layout="horizontal", gap=8, as_="ltabs"))
for i, (label, active) in enumerate([("For Sale", True), ("For Rent", False), ("Recent Listings", False)]):
    fill = BRAND if active else FIELD
    tc = "#FFFFFF" if active else INK
    steps2.append(F(REF("ltabs"), f"LTab {label}", 0, 0, 160, 44, fill=fill, radius=999,
                    layout="horizontal", main="center", cross="center", as_=f"lt{i}"))
    steps2.append(T(REF(f"lt{i}"), label, 0, 0, 140, 15, tc, "Jost", "Bold", align="center"))
for r in range(2):
    steps2.append(F(REF("feat"), f"Row {r+1}", 80, 180 + r * 484, 1280, 460, layout="horizontal", gap=24, as_=f"row{r}"))
    for c in range(3):
        d = LISTINGS6[r * 3 + c]
        steps2 += listing_card(REF(f"row{r}"), f"card{r}{c}", 0, 0, *d)
# Property types y 2160..2520
steps2.append(F(REF("home"), "Property types", 0, 2160, 1440, 360, fill=CREAM, as_="types"))
steps2 += section_title(REF("types"), 32, "EXPLORE BY CATEGORY", "Property types",
                        "Houses, apartments, land and more — across Accra.")
steps2.append(F(REF("types"), "Type tiles", 80, 120, 1280, 200, layout="horizontal", gap=24, as_="tiles"))
for i, (name, count, photo) in enumerate([("Houses", 96, "323780"), ("Apartments", 74, "323775"),
                                           ("Land", 41, "259280"), ("Commercial", 22, "164558"),
                                           ("Short stay", 15, "1396122")]):
    steps2.append(F(REF("tiles"), f"Tile {name}", 0, 0, 232, 200, fill=PAPER, radius=16,
                    stroke=BORDER, layout="vertical", gap=0, as_=f"tile{i}"))
    steps2.append(F(REF(f"tile{i}"), "Tile photo", 0, 0, 232, 140, fill=CREAM, sh="fill", sv="fixed", as_=f"tile{i}_ph"))
    steps2.append(IMG(REF(f"tile{i}_ph"), img(photo), 0, 0, 232, 140, name="Type photo"))
    steps2.append(F(REF(f"tile{i}"), "Tile body", 0, 0, 232, 60, layout="vertical", gap=2,
                    pad=[10, 14, 10, 14], sh="fill", as_=f"tile{i}_bd"))
    steps2.append(T(REF(f"tile{i}_bd"), name, 0, 0, 204, 17, INK, "Jost", "Bold"))
    steps2.append(T(REF(f"tile{i}_bd"), f"{count} homes", 0, 0, 204, 13, MUTED, "Jost", "Regular"))

with open(os.path.join(DESIGN, "steps2.jsonl"), "w") as f:
    for s in steps2:
        # $ref only resolves within one run; Homepage frame is node id 2
        f.write(json.dumps(s).replace('{"$ref": "home"}', "2") + "\n")
print("steps2:", len(steps2))

# ---------------- CHUNK 3: stats band, agents, services ----------------
steps3 = []
# Stats band y 2520..2700 (brand-dark)
steps3.append(F(REF("home"), "Stats band", 0, 2520, 1440, 180, fill=BRAND_D, layout="horizontal",
                gap=24, pad=[40, 80, 40, 80], cross="center", as_="stats"))
for i, (num, label) in enumerate([("12", "homes listed"), ("4", "verified agents"),
                                   ("7", "areas covered"), ("248", "homes in Greater Accra")]):
    steps3.append(F(REF("stats"), f"Stat {label}", 0, 0, 300, 100, fill=BRAND_D, layout="vertical", gap=6, as_=f"st{i}"))
    steps3.append(T(REF(f"st{i}"), num, 0, 0, 280, 40, GOLD_SOFT, "Marcellus", "Regular"))
    steps3.append(T(REF(f"st{i}"), label, 0, 0, 280, 15, "#FFFFFF", "Jost", "Regular"))
# Agents y 2700..3120
steps3.append(F(REF("home"), "Featured agents", 0, 2700, 1440, 520, fill=PAPER, as_="agents"))
steps3 += section_title(REF("agents"), 32, "MEET THE TEAM", "Featured agents",
                        "Real people, real numbers — call them directly.")
steps3.append(F(REF("agents"), "Agent row", 80, 120, 1280, 372, layout="horizontal", gap=24, as_="arow"))
for i, (photo, name, role, count, phone) in enumerate([
        ("774909", "Ama Serwaa Mensah", "Senior Sales Consultant", 42, "+233 24 000 0001"),
        ("3785079", "Kwame Osei Boateng", "Head of Lettings", 38, "+233 24 000 0002"),
        ("1130626", "Efua Adjei", "Short Stay Specialist", 21, "+233 24 000 0003"),
        ("1043471", "Yaw Owusu Danquah", "Land & Investment", 27, "+233 24 000 0004")]):
    steps3 += agent_card(REF("arow"), f"ag{i}", 0, 0, photo, name, role, count, phone)
# Services y 3120..3460
steps3.append(F(REF("home"), "Services", 0, 3220, 1440, 340, fill=CREAM, as_="services"))
steps3 += section_title(REF("services"), 32, "FOR OWNERS & BUYERS", "Services",
                        "Valuation, finance and listing — in one place.")
steps3.append(F(REF("services"), "Service cards", 80, 120, 1280, 180, layout="horizontal", gap=24, as_="srow"))
for i, (title, body, cta) in enumerate([
        ("What's your home worth?", "A free valuation from a local agent who knows your street.", "Get a valuation →"),
        ("Mortgage calculator", "Work out what a home in Accra costs you each month.", "Calculate →"),
        ("List your property", "Advertise with us — photos, viewings and paperwork handled.", "List with us →")]):
    steps3.append(F(REF("srow"), f"Service {title[:12]}", 0, 0, 400, 180, fill=PAPER, radius=16,
                    stroke=BORDER, layout="vertical", gap=10, pad=[24, 24, 24, 24], as_=f"sv{i}"))
    steps3.append(T(REF(f"sv{i}"), title, 0, 0, 352, 22, INK, "Marcellus", "Regular"))
    steps3.append(T(REF(f"sv{i}"), body, 0, 0, 352, 15, MUTED, "Jost", "Regular", h=44, lh="150%"))
    steps3.append(T(REF(f"sv{i}"), cta, 0, 0, 352, 15, GOLD_DEEP, "Jost", "Bold"))

with open(os.path.join(DESIGN, "steps3.jsonl"), "w") as f:
    for s in steps3:
        # $ref only resolves within one run; Homepage frame is node id 2
        f.write(json.dumps(s).replace('{"$ref": "home"}', "2") + "\n")
print("steps3:", len(steps3))

# ---------------- CHUNK 4: blog, alerts, footer ----------------
steps4 = []
# Blog y 3460..3920
steps4.append(F(REF("home"), "Guides", 0, 3560, 1440, 460, fill=PAPER, as_="blog"))
steps4 += section_title(REF("blog"), 32, "GUIDES & ADVICE", "Buying and renting in Ghana",
                        "Straight answers before you pay a pesewa.")
steps4.append(F(REF("blog"), "Guide cards", 80, 120, 1280, 300, layout="horizontal", gap=24, as_="brow"))
for i, (title, photo) in enumerate([
        ("Buying property in Ghana, step by step", "186077"),
        ("Renting in Accra: what to check before you pay", "259600"),
        ("Land title checks before you pay a pesewa", "210617")]):
    steps4.append(F(REF("brow"), f"Guide {i}", 0, 0, 400, 300, fill=PAPER, radius=16, stroke=BORDER,
                    layout="vertical", gap=0, shadow=SHADOW_SM, as_=f"bg{i}"))
    steps4.append(F(REF(f"bg{i}"), "Guide photo", 0, 0, 400, 180, fill=CREAM, sh="fill", sv="fixed", as_=f"bg{i}_ph"))
    steps4.append(IMG(REF(f"bg{i}_ph"), img(photo), 0, 0, 400, 180, name="Guide photo"))
    steps4.append(F(REF(f"bg{i}"), "Guide body", 0, 0, 400, 120, layout="vertical", gap=8,
                    pad=[16, 16, 16, 16], sh="fill", as_=f"bg{i}_bd"))
    steps4.append(T(REF(f"bg{i}_bd"), title, 0, 0, 368, 20, INK, "Marcellus", "Regular", lh="130%"))
    steps4.append(T(REF(f"bg{i}_bd"), "Read the guide →", 0, 0, 368, 14, GOLD_DEEP, "Jost", "Bold"))
# Alerts y 3920..4120 (brand)
steps4.append(F(REF("home"), "Alerts", 0, 4020, 1440, 200, fill=BRAND, layout="horizontal",
                gap=40, pad=[48, 80, 48, 80], cross="center", as_="alerts"))
steps4.append(F(REF("alerts"), "Alerts copy", 0, 0, 560, 104, fill=BRAND, layout="vertical", gap=8, as_="alcopy"))
steps4.append(T(REF("alcopy"), "Get property alerts", 0, 0, 560, 28, "#FFFFFF", "Marcellus", "Regular"))
steps4.append(T(REF("alcopy"), "New homes in your area, in your inbox — no spam, unsubscribe anytime.",
                0, 0, 560, 15, "#FFFFFF", "Jost", "Regular", lh="150%"))
steps4.append(F(REF("alerts"), "Email field", 0, 0, 360, 52, fill=PAPER, radius=999,
                layout="horizontal", cross="center", pad=[0, 20, 0, 20], as_="emailf"))
steps4.append(T(REF("emailf"), "you@example.com", 0, 0, 320, 15, MUTED, "Jost", "Regular"))
steps4.append(F(REF("alerts"), "Alert btn", 0, 0, 180, 52, fill=GOLD, radius=999,
                layout="horizontal", main="center", cross="center", as_="albtn"))
steps4.append(T(REF("albtn"), "Sign up", 0, 0, 140, 15, INK, "Jost", "Bold", align="center"))
# Footer y 4120..4400 (brand-dark)
steps4.append(F(REF("home"), "Footer", 0, 4220, 1440, 280, fill=BRAND_D, layout="vertical",
                gap=0, pad=[40, 80, 24, 80], as_="footer"))
steps4.append(F(REF("footer"), "Footer cols", 0, 0, 1280, 160, fill=BRAND_D, layout="horizontal", gap=40, as_="fcols"))
for i, (head, links) in enumerate([
        ("Property types", "Houses · Apartments · Land · Commercial · Short stay"),
        ("Popular areas", "East Legon · Airport Residential · Osu · Dzorwulu · Spintex"),
        ("Company", "About · Contact · FAQs · Careers · Agents"),
        ("Legal", "Terms · Privacy · Cookies · SAMPLE demo notice")]):
    steps4.append(F(REF("fcols"), f"FCol {head}", 0, 0, 290, 160, fill=BRAND_D, layout="vertical", gap=10, as_=f"fc{i}"))
    steps4.append(T(REF(f"fc{i}"), head, 0, 0, 290, 15, GOLD_SOFT, "Jost", "Bold"))
    steps4.append(T(REF(f"fc{i}"), links, 0, 0, 290, 14, "#FFFFFF", "Jost", "Regular", lh="170%"))
steps4.append(R(REF("footer"), "Footer divider", 0, 0, 1280, 1, fill="#1E4A3C"))
steps4.append(T(REF("footer"), "© 2026 Fie Pa Homes — SAMPLE DEMO. Fie Pa Homes is a fictional agency; all homes, agents and prices are illustrative.",
                0, 0, 1280, 13, "#FFFFFF", "Jost", "Regular"))

with open(os.path.join(DESIGN, "steps4.jsonl"), "w") as f:
    for s in steps4:
        # $ref only resolves within one run; Homepage frame is node id 2
        f.write(json.dumps(s).replace('{"$ref": "home"}', "2") + "\n")
print("steps4:", len(steps4))

# ---------------- CHUNK 5: Listing Card, Property Detail, Admin frames ----------------
steps5 = []
# Listing Card frame at (1560, 0), 640 x 640
steps5.append({"command": "frame.create", "as": "lcard",
               "params": {"x": 1560, "y": 0, "width": 640, "height": 640,
                          "name": "Listing Card", "props": {"fill": CREAM}}})
steps5.append(T(REF("lcard"), "Listing Card — component", 40, 32, 560, 24, INK, "Marcellus", "Regular"))
steps5 += listing_card(REF("lcard"), "lc0", 40, 80, *LISTINGS6[0])
steps5.append(T(REF("lcard"), "Badge: For Sale / For Rent / Short Stay", 480, 120, 140, 40, MUTED, "Jost", "Regular", lh="150%"))
steps5.append(T(REF("lcard"), "Price: GH₵, basis labelled", 480, 260, 140, 40, MUTED, "Jost", "Regular", lh="150%"))
steps5.append(T(REF("lcard"), "Agent row: photo + name", 480, 420, 140, 40, MUTED, "Jost", "Regular", lh="150%"))
# Property Detail frame at (0, 4500), 1440 x 1500
steps5.append({"command": "frame.create", "as": "detail",
               "params": {"x": 0, "y": 4500, "width": 1440, "height": 1560,
                          "name": "Property Detail", "props": {"fill": PAPER}}})
steps5.append(T(REF("detail"), "4-bed detached house with pool and boys' quarters", 80, 40, 1280, 32, INK, "Marcellus", "Regular"))
steps5.append(T(REF("detail"), "No. 12 Pineapple Street, East Legon, Accra", 80, 82, 1280, 16, MUTED, "Jost", "Regular"))
steps5.append(F(REF("detail"), "Gallery main", 80, 120, 800, 500, fill=CREAM, radius=16, as_="gal"))
steps5.append(IMG(REF("gal"), img("323780"), 0, 0, 800, 500, name="Gallery main"))
steps5.append(F(REF("detail"), "Thumbs", 80, 636, 800, 110, layout="horizontal", gap=12, as_="thumbs"))
for i, pid in enumerate(["323775", "259600", "186077"]):
    steps5.append(F(REF("thumbs"), f"Thumb {i}", 0, 0, 180, 110, fill=CREAM, radius=12, as_=f"th{i}"))
    steps5.append(IMG(REF(f"th{i}"), img(pid), 0, 0, 180, 110, name="Gallery thumb"))
steps5.append(F(REF("detail"), "Price card", 920, 120, 440, 200, fill=CREAM, radius=16,
                layout="vertical", gap=8, pad=[24, 24, 24, 24], as_="pcard"))
steps5.append(T(REF("pcard"), "GH₵ 4,850,000", 0, 0, 392, 32, INK, "Jost", "Bold"))
steps5.append(T(REF("pcard"), "For Sale · outright price", 0, 0, 392, 15, GOLD_DEEP, "Jost", "Bold"))
steps5.append(T(REF("pcard"), "4 beds · 5 baths · 520 m² · 2 parking", 0, 0, 392, 15, MUTED, "Jost", "Regular"))
steps5.append(F(REF("pcard"), "Book btn", 0, 0, 392, 52, fill=BRAND, radius=999,
                layout="horizontal", main="center", cross="center", as_="bookbtn"))
steps5.append(T(REF("bookbtn"), "Book a viewing", 0, 0, 300, 16, "#FFFFFF", "Jost", "Bold", align="center"))
steps5.append(T(REF("detail"), "A light-filled family home on a quiet East Legon street, set behind a walled compound with a pool, mature garden and a separate boys' quarters. Open-plan living and dining, a fitted kitchen, and four en-suite bedrooms upstairs.",
                80, 780, 800, 16, INK, "Jost", "Regular", h=80, lh="160%"))
steps5.append(T(REF("detail"), "Amenities", 80, 880, 800, 22, INK, "Marcellus", "Regular"))
steps5.append(T(REF("detail"), "✓ Swimming pool      ✓ Standby generator      ✓ Borehole water      ✓ Air conditioning\n✓ Fitted kitchen      ✓ 24-hr security      ✓ Walled compound      ✓ Boys' quarters",
                80, 912, 800, 15, INK, "Jost", "Regular", h=60, lh="180%"))
steps5.append(F(REF("detail"), "Agent card", 920, 360, 440, 220, fill=PAPER, radius=16, stroke=BORDER,
                layout="vertical", gap=8, pad=[20, 20, 20, 20], as_="acard"))
steps5.append(F(REF("acard"), "Agent photo", 0, 0, 64, 64, fill=CREAM, radius=999, as_="acph"))
steps5.append(IMG(REF("acph"), img("774909"), 0, 0, 64, 64, name="Agent photo"))
steps5.append(T(REF("acard"), "Ama Serwaa Mensah", 0, 0, 392, 18, INK, "Jost", "Bold"))
steps5.append(T(REF("acard"), "Senior Sales Consultant · 42 listings", 0, 0, 392, 14, MUTED, "Jost", "Regular"))
steps5.append(T(REF("acard"), "+233 24 000 0001 · ama@fie-pa-homes.com", 0, 0, 392, 14, INK, "Jost", "Regular"))
steps5.append(F(REF("detail"), "Calculator", 920, 620, 440, 220, fill=CREAM, radius=16,
                layout="vertical", gap=8, pad=[20, 20, 20, 20], as_="calc"))
steps5.append(T(REF("calc"), "Mortgage calculator", 0, 0, 392, 20, INK, "Marcellus", "Regular"))
steps5.append(T(REF("calc"), "Price GH₵ 4,850,000 · Deposit 20% · 15 years · 18% p.a.", 0, 0, 392, 15, MUTED, "Jost", "Regular"))
steps5.append(T(REF("calc"), "About GH₵ 71,400 / month", 0, 0, 392, 24, BRAND, "Jost", "Bold"))
steps5.append(T(REF("calc"), "Estimate only — your bank confirms the real figure.", 0, 0, 392, 13, MUTED, "Jost", "Regular"))
steps5.append(T(REF("detail"), "Similar properties", 80, 1020, 1280, 26, INK, "Marcellus", "Regular"))
steps5.append(F(REF("detail"), "Similar row", 80, 1060, 1280, 460, layout="horizontal", gap=24, as_="simrow"))
for i, d in enumerate([LISTINGS6[2], LISTINGS6[4], LISTINGS6[1]]):
    steps5 += listing_card(REF("simrow"), f"sim{i}", 0, 0, *d)
# Admin frame at (1560, 700), 1440 x 1000
steps5.append({"command": "frame.create", "as": "admin",
               "params": {"x": 1560, "y": 700, "width": 1440, "height": 1000,
                          "name": "Admin Dashboard", "props": {"fill": CREAM}}})
steps5.append(F(REF("admin"), "Admin header", 0, 0, 1440, 72, fill=BRAND_D, layout="horizontal",
                gap=16, pad=[16, 40, 16, 40], cross="center", as_="ahead"))
steps5.append(T(REF("ahead"), "Fie Pa · Admin", 0, 0, 300, 20, "#FFFFFF", "Marcellus", "Regular"))
steps5.append(T(REF("ahead"), "demo@fie-pa-homes.com", 0, 0, 300, 14, GOLD_SOFT, "Jost", "Regular", align="right"))
steps5.append(F(REF("admin"), "KPI row", 40, 100, 1360, 120, layout="horizontal", gap=24, as_="kpis"))
for i, (num, label) in enumerate([("12", "Listings"), ("8", "Enquiries"), ("5", "Viewing bookings"), ("3", "Confirmed")]):
    steps5.append(F(REF("kpis"), f"KPI {label}", 0, 0, 322, 120, fill=PAPER, radius=16, stroke=BORDER,
                    layout="vertical", gap=6, pad=[20, 24, 20, 24], as_=f"kpi{i}"))
    steps5.append(T(REF(f"kpi{i}"), num, 0, 0, 274, 32, BRAND, "Jost", "Bold"))
    steps5.append(T(REF(f"kpi{i}"), label, 0, 0, 274, 15, MUTED, "Jost", "Regular"))
steps5.append(F(REF("admin"), "Bookings table", 40, 260, 1360, 320, fill=PAPER, radius=16, stroke=BORDER,
                layout="vertical", gap=0, pad=[24, 24, 24, 24], as_="btable"))
steps5.append(T(REF("btable"), "Viewing bookings", 0, 0, 1312, 22, INK, "Marcellus", "Regular"))
steps5.append(T(REF("btable"), "FP-2481 · 4-bed detached house, East Legon · Sat 12 Dec, 10:00 · Ama Serwaa Mensah · Pending",
                0, 0, 1312, 16, INK, "Jost", "Regular"))
steps5.append(T(REF("btable"), "FP-2482 · 3-bed serviced apartment, Airport City · Sat 12 Dec, 14:00 · Kwame Osei Boateng · Pending",
                0, 0, 1312, 16, INK, "Jost", "Regular"))
steps5.append(T(REF("btable"), "FP-2483 · 2-bed apartment, Osu · Sun 13 Dec, 11:00 · Efua Adjei · Confirmed",
                0, 0, 1312, 16, INK, "Jost", "Regular"))
steps5.append(T(REF("btable"), "Bookings land here from the Book-a-viewing modal (localStorage demo store).",
                0, 0, 1312, 14, MUTED, "Jost", "Regular"))

with open(os.path.join(DESIGN, "steps5.jsonl"), "w") as f:
    for s in steps5:
        f.write(json.dumps(s) + "\n")
print("steps5:", len(steps5))
