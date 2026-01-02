# PlasmaWaveBackground - Standalone Hero Background Animation

A beautiful, self-contained React component that creates a WebGL-based plasma wave background animation. Perfect for hero sections and landing pages.

## Installation

### Required Dependencies

```bash
npm install ogl
# or
yarn add ogl
```

**Note:** React is required (comes with most React projects).

## Usage

### Basic Example

```jsx
import React from 'react';
import PlasmaWaveBackground from './PlasmaWaveBackground';

function App() {
  return (
    <div style={{ position: 'relative', height: '100vh', width: '100%' }}>
      {/* Background Animation */}
      <PlasmaWaveBackground 
        xOffset={40}
        yOffset={0}
        rotationDeg={-45}
      />
      
      {/* Your Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h1>Your Hero Content</h1>
      </div>
    </div>
  );
}

export default App;
```

### With Custom Styling

```jsx
import React from 'react';
import PlasmaWaveBackground from './PlasmaWaveBackground';

function HeroSection() {
  return (
    <section style={{ 
      position: 'relative', 
      height: '100vh', 
      width: '100%',
      overflow: 'hidden'
    }}>
      <PlasmaWaveBackground 
        xOffset={0}
        yOffset={0}
        rotationDeg={0}
        speed1={0.05}
        speed2={0.05}
      />
      
      <div style={{ 
        position: 'relative', 
        zIndex: 1,
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <h1 style={{ color: 'white' }}>Welcome</h1>
      </div>
    </section>
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `xOffset` | `number` | `0` | Horizontal offset in pixels |
| `yOffset` | `number` | `0` | Vertical offset in pixels |
| `rotationDeg` | `number` | `0` | Rotation angle in degrees |
| `focalLength` | `number` | `0.8` | Camera focal length (affects perspective) |
| `speed1` | `number` | `0.05` | Animation speed for first wave |
| `speed2` | `number` | `0.05` | Animation speed for second wave |
| `dir2` | `number` | `1.0` | Direction multiplier for second wave |
| `bend1` | `number` | `1` | Bend amount for first wave |
| `bend2` | `number` | `0.5` | Bend amount for second wave |
| `fadeInDuration` | `number` | `2000` | Fade in duration in milliseconds |
| `pauseWhenOffscreen` | `boolean` | `true` | Pause animation when not visible |
| `rootMargin` | `string` | `'200px'` | IntersectionObserver root margin |
| `autoPauseOnScroll` | `boolean` | `true` | Automatically pause when scrolling past threshold |
| `scrollPauseThreshold` | `number` | `null` | Scroll threshold for pausing (null = auto-calculate) |
| `resumeOnScrollUp` | `boolean` | `false` | Resume animation when scrolling back up |
| `dynamicDpr` | `boolean` | `false` | Dynamically adjust device pixel ratio |

## Features

- ✅ **WebGL-based** - Smooth, performant animation
- ✅ **Mobile-friendly** - Automatically disabled on mobile devices
- ✅ **Performance optimized** - Pauses when offscreen, low DPR by default
- ✅ **Fallback support** - Graceful CSS gradient fallback if WebGL fails
- ✅ **Customizable** - Extensive props for customization
- ✅ **Self-contained** - Single file, no external CSS required

## Browser Support

- Modern browsers with WebGL support
- Falls back to CSS gradients on unsupported devices
- Automatically disabled on mobile devices (width <= 768px)

## Notes

- The component uses `position: absolute` and fills its container
- Make sure the parent container has `position: relative` and proper dimensions
- Content should have `zIndex: 1` or higher to appear above the background
- The component automatically handles cleanup and performance optimization

## Troubleshooting

**Animation not showing?**
- Check that the parent container has `position: relative` and dimensions
- Verify `ogl` is installed: `npm list ogl`
- Check browser console for WebGL errors

**Performance issues?**
- Try reducing `dpr` (device pixel ratio) - already set to 0.5 by default
- Enable `pauseWhenOffscreen` (default: true)
- Enable `autoPauseOnScroll` (default: true)

**Mobile not showing?**
- This is intentional - the component returns `null` on mobile devices
- You can modify the mobile check if needed

## License

Free to use in your projects!






