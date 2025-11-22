# Troubleshooting Goldfish App

## White Screen / Blank Page

If you're seeing a white page, follow these steps:

### 1. Check Browser Console

Open your browser's developer console:
- **Chrome/Edge**: Press `F12` or `Cmd+Option+I` (Mac) / `Ctrl+Shift+I` (Windows)
- **Firefox**: Press `F12` or `Cmd+Option+K` (Mac) / `Ctrl+Shift+K` (Windows)
- **Safari**: Enable Developer menu first (Safari > Preferences > Advanced > Show Develop menu), then press `Cmd+Option+C`

Look for any **red error messages**. Common errors and fixes:

#### Error: "OpenAI API key is missing"
**Fix**: Make sure you've added your API key to the `.env` file:
```bash
VITE_OPENAI_API_KEY=sk-your-actual-key-here
```
Then restart the dev server (`Ctrl+C` to stop, then `npm run dev` to restart).

#### Error: "Failed to fetch" or CORS errors
**Fix**: This is normal for development. The OpenAI API should work fine with `dangerouslyAllowBrowser: true`.

#### Error: "Cannot read property of undefined"
**Fix**: Clear browser cache and hard reload:
- Chrome/Firefox: `Cmd+Shift+R` (Mac) / `Ctrl+Shift+R` (Windows)
- Safari: `Cmd+Option+E` then `Cmd+R`

### 2. Verify Dev Server is Running

Check that the terminal shows:
```
VITE v7.2.2  ready in XXX ms
➜  Local:   http://localhost:5173/
```

If not running:
```bash
npm run dev
```

### 3. Clear Cache and Restart

```bash
# Stop the server (Ctrl+C)
# Clear node modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

### 4. Check Network Tab

In browser DevTools, open the **Network** tab and reload the page:
- Look for any **failed requests** (red status codes)
- Check if `main.tsx` loads successfully
- Verify all component files are loading

### 5. Test with Simple Component

If still broken, check if React is working at all by temporarily simplifying `src/App.tsx`:

```tsx
function App() {
  return <div style={{ padding: '50px', fontSize: '24px' }}>Hello Goldfish!</div>;
}
export default App;
```

If this works, the issue is with one of the components. Gradually add components back to find the problem.

## Common Specific Errors

### "React is not defined"
Make sure all component files import React:
```tsx
import React from 'react';
```

### "Cannot find module './styles/theme'"
The theme file might not be in the right location. Check:
```bash
ls src/styles/theme.ts
```

### TypeScript errors in IDE but app works
Run type checking:
```bash
npx tsc --noEmit
```

Fix any type errors shown.

### OpenAI API errors

#### "Invalid API key"
- Verify your API key starts with `sk-`
- Check for spaces or quotes around the key in `.env`
- Get a new key from https://platform.openai.com/api-keys

#### "Rate limit exceeded"
You've used up your API quota. Check usage at https://platform.openai.com/usage

#### "Model not found"
The GPT-4o-mini model requires API access. Try changing to `gpt-3.5-turbo` in `src/services/dory.ts` if needed.

## Still Not Working?

1. **Check this file exists and has content:**
   ```bash
   cat .env
   ```

2. **Verify all source files exist:**
   ```bash
   ls -la src/services/
   ls -la src/components/
   ```

3. **Check for syntax errors:**
   ```bash
   npm run build
   ```
   This will show any compilation errors.

4. **Look at browser's Application/Storage tab:**
   - Check localStorage for any stored data
   - Try clearing all site data and reloading

5. **Try a different browser:**
   Sometimes browser extensions can interfere

## Getting Help

If none of these work, please provide:
1. Browser console error messages (screenshot or copy-paste)
2. Terminal output
3. Contents of `.env` (hide the actual API key)
4. Browser and version
5. Operating system

The more details you provide, the easier it will be to diagnose!
