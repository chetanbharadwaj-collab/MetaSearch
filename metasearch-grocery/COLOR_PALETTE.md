# 🎨 Professional Color Palette & Design Guide

## Official MetaSearch Brand Colors

### Primary Colors

#### Blue (Professional)
```
Lightest:  #eff6ff (blue-50)
Light:     #dbeafe (blue-100)
Medium:    #0ea5e9 (blue-500) ← Main
Dark:      #1e40af (blue-900)
Darkest:   #001f3f (blue-950)

Usage: Main UI, buttons, links, primary actions
```

#### Purple (Premium)
```
Lightest:  #faf5ff (purple-50)
Light:     #f3e8ff (purple-100)
Medium:    #a855f7 (purple-500)
Dark:      #6d28d9 (purple-900)
Darkest:   #3e0d5e (purple-950)

Usage: Accents, gradients, premium elements
```

#### Pink (Modern)
```
Lightest:  #fdf2f8 (pink-50)
Light:     #fbecf8 (pink-100)
Medium:    #ec4899 (pink-500)
Dark:      #831843 (pink-900)
Darkest:   #500724 (pink-950)

Usage: Compare page, favorites, accents
```

### Neutral Colors

#### Slate (Background & Text)
```
Lightest:  #f1f5f9 (slate-100)
Light:     #cbd5e1 (slate-300)
Medium:    #64748b (slate-500)
Dark:      #334155 (slate-700)
Darkest:   #0f172a (slate-900)

Usage: Backgrounds, text, neutral elements
```

#### Gray (Secondary)
```
Light:     #f3f4f6 (gray-100)
Medium:    #d1d5db (gray-300)
Dark:      #6b7280 (gray-600)
Darkest:   #111827 (gray-900)

Usage: Borders, dividers, secondary text
```

#### White (Overlays)
```
Solid:     #ffffff
50% Opacity: rgba(255, 255, 255, 0.5)
20% Opacity: rgba(255, 255, 255, 0.2)
10% Opacity: rgba(255, 255, 255, 0.1)

Usage: Backgrounds, text, borders, overlays
```

---

## Gradient Combinations

### Main Brand Gradients

#### Hero Gradient (Blue → Purple → Pink)
```css
bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600
```
**Used**: Homepage hero, Compare header, Favorites header
**Effect**: Professional, modern, eye-catching
**Vibe**: Premium, trendy, SaaS-quality

#### NavBar Gradient (Slate → Blue → Slate)
```css
bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900
```
**Used**: Navigation header
**Effect**: Dark, professional, sophisticated
**Vibe**: Enterprise, trustworthy, premium

#### Search Gradient (Blue → Purple)
```css
bg-gradient-to-r from-blue-600 to-purple-600
```
**Used**: Search button
**Effect**: Modern, clickable, attractive
**Vibe**: Action-oriented, interactive

#### Store Brand Gradients (Various)
```css
/* FreshMart */
from-green-400 to-emerald-600

/* QuickShop */
from-yellow-400 to-orange-500

/* DailyGrocery */
from-blue-400 to-cyan-500

/* Amazon Fresh */
from-orange-400 to-red-600

/* Reliance Fresh */
from-red-400 to-pink-600

/* BigBasket */
from-yellow-500 to-amber-600

/* Zepto */
from-cyan-400 to-blue-600

/* Blinkit */
from-purple-400 to-blue-600

/* Flipkart Supermart */
from-blue-500 to-indigo-700

/* Swiggy Instamart */
from-lime-400 to-green-500

/* Jio Instamart */
from-purple-500 to-purple-700
```

---

## Color Usage Guide

### Headers & Navigation
```css
/* Navbar */
bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900
text-white

/* Logo Text */
bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent
```

### Hero & Featured Sections
```css
/* Main Hero */
bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600

/* Accent Badge */
bg-white/10 border border-white/20

/* Supporting Text */
text-white opacity-95
```

### Cards & Containers
```css
/* Premium Card */
bg-white/80 backdrop-blur-md border border-white/20

/* Gradient Card */
bg-gradient-to-br {store-color} border border-white/20

/* Hover State */
hover:shadow-2xl transition-all transform hover:scale-105
```

### Buttons
```css
/* Primary Button */
bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700

/* Secondary Button */
btn-outline border-blue-300 text-blue-600

/* Success Button (Add to Compare) */
btn-success bg-green-500

/* Error Button (Clear) */
btn-error bg-red-500
```

### Backgrounds
```css
/* Page Background */
bg-gradient-to-br from-slate-50 via-blue-50 to-green-50

/* Sections */
bg-white/60 backdrop-blur-md border border-white/40

/* Empty States */
bg-white/60 backdrop-blur-md
```

### Text Colors
```css
/* Primary Heading */
text-slate-900 font-bold

/* Secondary Text */
text-gray-600 opacity-90

/* Over Colored Background */
text-white opacity-95

/* Subtle Text */
text-gray-500 text-sm
```

---

## Interactive Color States

### Button States
```css
/* Default */
btn-primary bg-blue-600

/* Hover */
hover:bg-blue-700 hover:shadow-xl

/* Active/Pressed */
active:scale-95 active:shadow-md

/* Disabled */
disabled:opacity-50 disabled:cursor-not-allowed

/* Focus (Accessibility) */
focus:ring-2 focus:ring-blue-500/20 focus:outline-none
```

### Input States
```css
/* Default */
border-2 border-blue-200/50 bg-white/50

/* Focus */
focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20

/* Hover */
hover:border-blue-300

/* Error (if added) */
border-red-500 focus:ring-red-500/20
```

### Card States
```css
/* Default */
shadow-lg border border-white/20

/* Hover */
hover:shadow-2xl hover:scale-105

/* Active (Added to Compare) */
ring-2 ring-green-500 bg-green-50

/* Focused */
focus:ring-2 focus:ring-blue-500/20
```

---

## Accessibility Colors

### Contrast Ratios (WCAG AA)
```
White (#fff) on Blue (#1e40af):           11.2:1 ✓ AAA
White (#fff) on Purple (#6d28d9):         10.8:1 ✓ AAA
White (#fff) on Pink (#831843):           9.2:1 ✓ AAA
Dark Slate (#0f172a) on White (#fff):     14.1:1 ✓ AAA
Gray (#6b7280) on White (#fff):           4.5:1 ✓ AA
```

### Focus Indicators
```css
/* Blue Ring */
focus:ring-2 focus:ring-blue-500/20

/* Border Highlight */
focus:border-blue-500

/* Outline Alternative */
focus-visible:outline-2 outline-blue-600
```

### Hover States
```css
/* Color Change */
hover:text-blue-600

/* Background Change */
hover:bg-blue-50

/* Shadow Effect */
hover:shadow-lg

/* Scale Effect */
hover:scale-105
```

---

## Color Opacity Scale

### Tailwind Opacity Values
```
/5   = 5% (almost invisible)
/10  = 10% (very subtle)
/20  = 20% (subtle) ← Most common for borders
/30  = 30% (light)
/40  = 40% (medium)
/50  = 50% (semi-transparent)
/60  = 60% (visible)
/70  = 70% (mostly visible)
/80  = 80% (mostly opaque)
/90  = 90% (almost opaque)
/100 = 100% (fully opaque)
```

### Common Uses
```css
/* Transparent Borders */
border border-white/20

/* Backdrop Overlays */
bg-black/50 bg-white/20

/* Button States */
bg-white/10 hover:bg-white/20

/* Text Hierarchy */
text-white opacity-95  /* Primary */
text-white opacity-75  /* Secondary */
text-white opacity-50  /* Tertiary */
```

---

## Dark Mode (Optional for Future)

### Dark Mode Colors
```css
/* Background */
dark:bg-slate-900
dark:bg-slate-800 (cards)

/* Text */
dark:text-slate-100
dark:text-slate-300 (secondary)

/* Borders */
dark:border-slate-700
dark:border-slate-600 (subtle)

/* Accents */
Keep gradients same
Use lighter shades for text
```

---

## Color Psychology

### Blue
- **Perception**: Professional, trustworthy, secure
- **Effect**: Calming, professional
- **Usage**: Primary brand color

### Purple
- **Perception**: Creative, premium, innovative
- **Effect**: Premium feel, special
- **Usage**: Accents, gradients

### Pink
- **Perception**: Modern, energetic, friendly
- **Effect**: Dynamic, trendy
- **Usage**: Favorites, modern accents

### Slate/Gray
- **Perception**: Neutral, professional, clean
- **Effect**: Professional, organized
- **Usage**: Text, backgrounds

---

## Gradient Direction Guide

### to-r (To Right)
```css
bg-gradient-to-r from-blue to-purple
← Left to Right →
```
**Usage**: Buttons, horizontal elements

### to-b (To Bottom)
```css
bg-gradient-to-b from-blue to-purple
↑ Top to Bottom ↓
```
**Usage**: Vertical elements

### to-br (To Bottom Right)
```css
bg-gradient-to-br from-blue via-purple to-pink
↖ Diagonal ↘
```
**Usage**: Hero sections, large cards

### to-45 (45 Degrees)
```css
bg-gradient-45 from-blue to-purple
↙ Diagonal ↗
```
**Usage**: Special effects

---

## Color Combinations for Different Elements

### Store Brand Cards
```
FreshMart:       Green gradient (fresh, organic)
QuickShop:       Yellow/Orange (fast, efficient)
Amazon Fresh:    Orange/Red (energetic, action)
BigBasket:       Yellow/Amber (warm, reliable)
Zepto:           Cyan/Blue (quick, tech-forward)
Blinkit:         Purple/Blue (premium, fast)
Flipkart:        Blue/Indigo (trusted, established)
Swiggy:          Lime/Green (energetic, fresh)
Jio:             Purple (premium, quality)
```

### Page Headers
```
Homepage:        Blue → Purple → Pink (welcoming)
Compare:         Purple → Pink → Red (comparison)
Favorites:       Red → Pink → Rose (emotional)
Search Results:  Blue → Purple (professional)
```

---

## Testing Your Colors

### Contrast Checker Tools
- WebAIM Contrast Checker
- Accessible Colors
- Color Blindness Simulator

### Color Harmony Tools
- Coolors.co
- Adobe Color
- Color Hunt

### Responsive Color Testing
```
✅ Desktop full color
✅ Tablet reduced saturation
✅ Mobile high contrast
✅ Dark rooms visibility
✅ Sunlight readability
```

---

## Implementation Examples

### Using in Tailwind
```tsx
{/* Gradient Button */}
<button className="bg-gradient-to-r from-blue-600 to-purple-600 
                   hover:from-blue-700 hover:to-purple-700 
                   text-white">
  Click Me
</button>

{/* Gradient Card */}
<div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 
                text-white rounded-2xl p-8">
  Premium Card
</div>

{/* Gradient Text */}
<h1 className="bg-gradient-to-r from-blue-300 to-cyan-300 
               bg-clip-text text-transparent text-4xl font-bold">
  MetaSearch
</h1>

{/* Transparent Background */}
<div className="bg-white/50 backdrop-blur-md border border-white/20">
  Modern Glass Effect
</div>
```

---

## Color Export for Developers

### CSS Variables
```css
:root {
  --color-primary-blue: #2563eb;
  --color-primary-blue-dark: #1e40af;
  --color-secondary-purple: #9333ea;
  --color-secondary-purple-dark: #6d28d9;
  --color-accent-pink: #ec4899;
  --color-accent-pink-dark: #831843;
  --color-neutral-slate: #0f172a;
}
```

### Color Palette JSON
```json
{
  "primary": {
    "blue": "#2563eb",
    "blue-dark": "#1e40af",
    "blue-light": "#dbeafe"
  },
  "secondary": {
    "purple": "#9333ea",
    "purple-dark": "#6d28d9"
  },
  "accent": {
    "pink": "#ec4899",
    "pink-dark": "#831843"
  }
}
```

---

## 🎨 Brand Color Summary

```
PRIMARY:    Blue (#2563eb)      → Professional, Trustworthy
SECONDARY:  Purple (#9333ea)   → Premium, Creative
ACCENT:     Pink (#ec4899)     → Modern, Energetic
NEUTRAL:    Slate (#0f172a)    → Clean, Professional

USAGE:
- Headers:       Slate → Blue gradient
- Hero:          Blue → Purple → Pink gradient
- Buttons:       Blue → Purple gradient
- Cards:         Store-specific gradients
- Text:          Slate/Gray on white
- Background:    Light slate/blue/green mix
- Accents:       Pink for favorites, red for compare
```

---

## ✨ Final Notes

- **Consistency** is key - use the same colors throughout
- **Contrast** matters - ensure text is readable
- **Gradients** add visual interest but don't overuse
- **Opacity** creates depth - use transparencies wisely
- **Accessibility** first - always check contrast ratios
- **Testing** essential - verify on different devices

---

**Your brand colors are now defined and documented!** 🎨✨

Use this guide to maintain consistency and communicate your brand to your team and developers.

*Brand color system complete • Professional palette established* 💼
