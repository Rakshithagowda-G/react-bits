# Cards Stack Component Integration Guide

## ✅ Integration Complete!

The **cards-stack** component has been successfully integrated into your skyneski project.

---

## 📁 Files Created

### 1. **Component Files**
- `src/components/ui/cards-stack.tsx` - Main cards-stack component
- `src/lib/utils.js` - Utility functions (cn helper)

### 2. **Integration Files**
- `src/components/landing/WhatWeServe/WhatWeServe.jsx` - "What We Serve" section
- `src/components/landing/WhatWeServe/WhatWeServe.css` - Styling for the section

### 3. **Updated Files**
- `src/pages/LandingPage.jsx` - Added WhatWeServe section

---

## 🎯 What Was Integrated

### **"What We Serve" Section**
A beautiful sticky scroll section showcasing your services with:
- **5 service cards** that stack and reveal on scroll
- **Sticky left sidebar** with section title and description
- **Smooth animations** powered by Framer Motion
- **Glassmorphism design** matching your brand aesthetic
- **Fully responsive** on all devices

---

## 🛠️ Technical Details

### **Dependencies**
All required dependencies were already installed in your project:
- ✅ `motion` (Framer Motion) - v12.23.12
- ✅ `clsx` - v2.1.1
- ✅ `tailwind-merge` - v3.3.1
- ✅ `tailwindcss` - v4.0.3
- ✅ TypeScript support configured

### **Component Structure**

```tsx
// cards-stack.tsx exports two components:

1. ContainerScroll - Wrapper for scrolling container
   Props: className, children, ...HTMLProps

2. CardSticky - Individual sticky card
   Props: 
   - index: number (required)
   - incrementY?: number (default: 10)
   - incrementZ?: number (default: 10)
   - className, children, ...MotionProps
```

---

## 🎨 Customization

### **Modify Services Content**
Edit `src/components/landing/WhatWeServe/WhatWeServe.jsx`:

```javascript
const SERVICES = [
  {
    id: "service-1",
    title: "Your Service Title",
    description: "Your service description...",
    number: "01"
  },
  // Add more services...
];
```

### **Adjust Styling**
Edit `src/components/landing/WhatWeServe/WhatWeServe.css`:
- Change colors (currently using purple theme: #7c3aed)
- Modify spacing and padding
- Adjust card sizes and effects
- Update responsive breakpoints

### **Animation Settings**
In the component, adjust:
```jsx
<CardSticky
  index={index + 2}  // Change starting index
  incrementY={10}     // Vertical spacing between cards
  incrementZ={10}     // Z-index increment
/>
```

---

## 📱 Responsive Behavior

- **Desktop (≥768px)**: Two-column layout with sticky sidebar
- **Tablet**: Adjusted spacing and font sizes
- **Mobile (<768px)**: Single column, reduced scroll height

---

## 🚀 Usage Examples

### **Basic Usage**
```jsx
import { ContainerScroll, CardSticky } from '@/components/ui/cards-stack';

<ContainerScroll className="min-h-[400vh]">
  {items.map((item, index) => (
    <CardSticky key={item.id} index={index}>
      <div>{item.content}</div>
    </CardSticky>
  ))}
</ContainerScroll>
```

### **Custom Spacing**
```jsx
<CardSticky 
  index={index} 
  incrementY={20}  // More vertical space
  incrementZ={5}   // Less z-index difference
>
  {children}
</CardSticky>
```

---

## 🎯 Where to Find It

The **"What We Serve"** section is now live on your landing page:
- **Position**: Between FeatureCards and FeaturesSection
- **Route**: Main landing page (`/`)
- **Scroll**: Scroll down past the feature cards to see it

---

## 🔧 Troubleshooting

### **If you see TypeScript errors:**
The project uses `.jsx` files but has TypeScript configured. The component is `.tsx` which is fine. If you prefer consistency:
```bash
# Rename to .jsx if needed
mv src/components/ui/cards-stack.tsx src/components/ui/cards-stack.jsx
```

### **If animations don't work:**
Ensure Framer Motion is imported correctly:
```javascript
import { motion } from 'motion/react';
```

### **If styles don't apply:**
Make sure the CSS file is imported in the component:
```javascript
import './WhatWeServe.css';
```

---

## 🎨 Design Features

- **Glassmorphism cards** with backdrop blur
- **Purple gradient theme** matching your brand (#7c3aed)
- **Smooth hover effects** with scale and glow
- **Sticky scroll behavior** for engaging UX
- **Responsive typography** that scales beautifully
- **Dark theme optimized** for your background

---

## 📦 Additional Components Available

The demo code included three variations:
1. ✅ **Process/Services** (Implemented as "What We Serve")
2. **Work/Projects** (Portfolio showcase)
3. **Achievements** (Stats cards)

You can create additional sections using the same pattern!

---

## 🎉 Next Steps

1. **Test the integration**: Run `npm run dev` and scroll to the section
2. **Customize content**: Update services to match your offerings
3. **Adjust colors**: Match your exact brand colors
4. **Add more sections**: Use the component for other content types

---

## 📚 Resources

- **Component Docs**: Check `cards-stack.tsx` for prop types
- **Framer Motion**: https://motion.dev/docs
- **Tailwind CSS**: https://tailwindcss.com/docs

---

**Integration completed successfully! 🚀**
The cards-stack component is now part of your skyneski website.
