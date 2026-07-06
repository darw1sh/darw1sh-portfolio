import { useEffect } from 'react';

export default function usePageMeta({ title, description }) {
  useEffect(() => {
    if (title) {
      document.title = `${title} | Mahmoud Darwish`;
    }

    if (description) {
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      }
    }
  }, [description, title]);
}
