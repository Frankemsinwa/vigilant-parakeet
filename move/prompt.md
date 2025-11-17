# Integrate Pricing Page into Existing Next.js Project

**Goal:** Integrate a new pricing page, provided in the `./move` directory, into an existing Next.js project. The integration should be clean, adhere to existing project conventions, and result in a fully functional pricing page accessible via a new route.

**Source Files:** All necessary files for the pricing page (components, logic, data, and styles) are located within the `./move` directory. The structure within `./move` mirrors the desired structure in the target Next.js project.

**Target Project:** Assume a standard Next.js project using the App Router, with Tailwind CSS configured.

**Tasks:**

1.  **Copy Files:**
    *   Copy the contents of `move/app/pricing/page.tsx` to `app/pricing/page.tsx` in the target project.
    *   Copy all files from `move/components/pricing/` to `components/pricing/` in the target project.
    *   Copy `move/components/ui/reveal.tsx` to `components/ui/reveal.tsx` in the target project.
    *   Copy `move/lib/content.ts` and `move/lib/utils.ts` to `lib/` in the target project.
    *   Copy `move/hooks/use-in-view.ts` to `hooks/` in the target project.
    *   Copy `move/content/pricing.json` to `content/` in the target project.

2.  **Integrate Global Styles:**
    *   Locate the main global CSS file in the target project (e.g., `app/globals.css`).
    *   Carefully merge the content of `move/styles/globals.css` into the target project's global CSS file. Pay close attention to:
        *   Tailwind CSS directives (`@import "tailwindcss";`, `@tailwind base;`, etc.). Ensure they are present and correctly ordered.
        *   Custom CSS variables (`:root` and `.dark` blocks). Merge these with existing variables, resolving any conflicts by prioritizing the target project's conventions where applicable, or adding new variables if they are unique to the pricing page.
        *   `@layer base` and `@layer utilities` rules, especially the `@keyframes` definitions for animations (`textReveal`, `cardRise`, `animated-gradient`, `fadeIn`, `slideUp`, `scaleIn`).

3.  **Install Dependencies:**
    *   Identify and install the required npm packages: `lucide-react`, `clsx`, `tailwind-merge`. Use the appropriate package manager command for the target project (e.g., `npm install`).

4.  **Configure `tsconfig.json`:**
    *   Verify or add the following `paths` aliases in the `compilerOptions` section of the target project's `tsconfig.json` to ensure `@/` imports resolve correctly:
        ```json
        {
          "compilerOptions": {
            "paths": {
              "@/*": ["./*"],
              "@/components/*": ["./components/*"],
              "@/lib/*": ["./lib/*"],
              "@/hooks/*": ["./hooks/*"],
              "@/content/*": ["./content/*"]
            }
          }
        }
        ```

5.  **Verify Tailwind CSS Configuration:**
    *   Ensure the target project's `tailwind.config.js` is configured to scan the newly added files for Tailwind classes (e.g., `content` array should include paths like `./app/**/*.{js,ts,jsx,tsx,mdx}`, `./components/**/*.{js,ts,jsx,tsx,mdx}`).

6.  **Testing and Verification:**
    *   After integration, ensure the development server starts without errors.
    *   Navigate to the new pricing page route (e.g., `/pricing`) and visually inspect it for correct rendering, styling, and functionality.

**Output:** Confirm successful integration and provide any notes on specific merges or decisions made during the process.
