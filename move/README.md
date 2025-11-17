# Pricing Page Migration

This folder contains all the necessary files to move the pricing page to a new Next.js project.

## 1. File Structure

The files are organized as follows:

- **`app/pricing/page.tsx`**: The main pricing page component.
- **`components/pricing/*.tsx`**: All the components used on the pricing page.
- **`components/ui/reveal.tsx`**: A shared UI component for animations.
- **`lib/content.ts`**: A utility file for accessing pricing data.
- **`lib/utils.ts`**: A utility file for combining CSS classes.
- **`hooks/use-in-view.ts`**: A hook for detecting when an element is in the viewport.
- **`content/pricing.json`**: The JSON file containing all the pricing data.
- **`styles/globals.css`**: The global CSS file with all the necessary styles and animations.

## 2. How to Integrate into Your Project

1.  **Copy Files**: Copy all the folders (`app`, `components`, `lib`, `hooks`, `content`, `styles`) into the root of your new Next.js project. If you already have these folders, merge the contents.

2.  **Integrate Global Styles**:
    - Open your new project's `app/globals.css` (or equivalent global stylesheet).
    - Copy the entire content of the `styles/globals.css` file from this folder into your new project's global CSS file.
    - **Important**: Review the CSS variables (`:root` and `.dark` blocks) and merge them with any existing variables in your new project to avoid conflicts.

3.  **Install Dependencies**:
    - Open a terminal in your new project's root directory and run the following command to install the necessary libraries:
      ```bash
      npm install lucide-react clsx tailwind-merge
      ```

4.  **Configure `tsconfig.json`**:
    - Ensure your new project's `tsconfig.json` has the following `paths` aliases configured under `compilerOptions`. This is crucial for the `@/` imports to resolve correctly.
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

5.  **Verify Tailwind CSS Configuration**:
    - Make sure your `tailwind.config.js` is set up correctly to process the classes in the new components. A standard configuration should work, but ensure it's looking at files in the `components` and `app` directories.

After following these steps, you should be able to navigate to `/pricing` in your application and see the new pricing page.
