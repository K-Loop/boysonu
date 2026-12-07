import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEFAULT_SITE_DATA } from '../data/defaultSiteData';
import {
  loadSiteData,
  saveSiteData,
  clearSiteData,
  saveMediaAsset,
  getMediaAsset,
  deleteMediaAsset,
  fileToOptimizedDataUrl,
} from '../utils/storage';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [siteData, setSiteData] = useState(() => loadSiteData(DEFAULT_SITE_DATA));
  const [mediaMap, setMediaMap] = useState({});

  useEffect(() => {
    saveSiteData(siteData);
  }, [siteData]);

  useEffect(() => {
    if (siteData.siteSettings?.seoTitle) {
      document.title = siteData.siteSettings.seoTitle;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && siteData.siteSettings?.seoDescription) {
      metaDesc.setAttribute('content', siteData.siteSettings.seoDescription);
    }
  }, [siteData.siteSettings?.seoTitle, siteData.siteSettings?.seoDescription]);

  // Resolve any idb:// references into usable Data URLs
  useEffect(() => {
    const refs = new Set();
    siteData.artworks.forEach((art) => {
      if (art.image?.startsWith('idb://')) refs.add(art.image);
    });
    const { heroImage, aboutImage, contactDecorativeImage } = siteData.homeContent;
    [heroImage, aboutImage, contactDecorativeImage, siteData.siteSettings.logoImage].forEach(
      (ref) => {
        if (ref?.startsWith('idb://')) refs.add(ref);
      }
    );

    refs.forEach(async (ref) => {
      if (!mediaMap[ref]) {
        try {
          const url = await getMediaAsset(ref);
          if (url) {
            setMediaMap((prev) => ({ ...prev, [ref]: url }));
          }
        } catch {
          // Ignore missing local media entry
        }
      }
    });
  }, [siteData, mediaMap]);

  const resolveImage = useCallback(
    (ref) => {
      if (!ref) return '';
      if (ref.startsWith('idb://')) {
        return mediaMap[ref] || '';
      }
      return ref;
    },
    [mediaMap]
  );

  const uploadImageFile = useCallback(async (file) => {
    const dataUrl = await fileToOptimizedDataUrl(file);
    const id = `media_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const ref = await saveMediaAsset(id, dataUrl);
    setMediaMap((prev) => ({ ...prev, [ref]: dataUrl }));
    return ref;
  }, []);

  const addArtwork = useCallback((artwork) => {
    setSiteData((prev) => {
      const nextOrder =
        prev.artworks.length > 0
          ? Math.max(...prev.artworks.map((a) => a.order || 0)) + 1
          : 1;
      const newArt = {
        ...artwork,
        id: `art-${Date.now()}`,
        order: artwork.order ?? nextOrder,
      };
      return { ...prev, artworks: [...prev.artworks, newArt] };
    });
  }, []);

  const updateArtwork = useCallback((id, updates) => {
    setSiteData((prev) => ({
      ...prev,
      artworks: prev.artworks.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    }));
  }, []);

  const deleteArtwork = useCallback((id) => {
    setSiteData((prev) => {
      const target = prev.artworks.find((a) => a.id === id);
      if (target?.image?.startsWith('idb://')) {
        deleteMediaAsset(target.image).catch(() => {});
      }
      return {
        ...prev,
        artworks: prev.artworks.filter((a) => a.id !== id),
      };
    });
  }, []);

  const reorderArtworks = useCallback((orderedIds) => {
    setSiteData((prev) => {
      const map = new Map(prev.artworks.map((a) => [a.id, a]));
      const reordered = orderedIds
        .map((id, idx) => {
          const item = map.get(id);
          return item ? { ...item, order: idx + 1 } : null;
        })
        .filter(Boolean);
      return { ...prev, artworks: reordered };
    });
  }, []);

  const addCategory = useCallback((name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setSiteData((prev) => {
      if (prev.categories.includes(trimmed)) return prev;
      return { ...prev, categories: [...prev.categories, trimmed] };
    });
  }, []);

  const deleteCategory = useCallback((name) => {
    if (name === 'All') return;
    setSiteData((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c !== name),
    }));
  }, []);

  const updateHomeContent = useCallback((updates) => {
    setSiteData((prev) => ({
      ...prev,
      homeContent: { ...prev.homeContent, ...updates },
    }));
  }, []);

  const updateContactInfo = useCallback((updates) => {
    setSiteData((prev) => ({
      ...prev,
      contactInfo: { ...prev.contactInfo, ...updates },
    }));
  }, []);

  const updateShippingInfo = useCallback((updates) => {
    setSiteData((prev) => ({
      ...prev,
      shippingInfo: { ...prev.shippingInfo, ...updates },
    }));
  }, []);

  const updateSiteSettings = useCallback((updates) => {
    setSiteData((prev) => ({
      ...prev,
      siteSettings: {
        ...prev.siteSettings,
        ...updates,
        socialLinks: {
          ...prev.siteSettings.socialLinks,
          ...(updates.socialLinks || {}),
        },
      },
    }));
  }, []);

  const resetToDefaults = useCallback(() => {
    clearSiteData();
    setSiteData(DEFAULT_SITE_DATA);
  }, []);

  const sortedArtworks = [...siteData.artworks].sort(
    (a, b) => (a.order || 999) - (b.order || 999)
  );
  const publishedArtworks = sortedArtworks.filter((a) => a.published !== false);

  return (
    <SiteContext.Provider
      value={{
        siteData,
        sortedArtworks,
        publishedArtworks,
        resolveImage,
        uploadImageFile,
        addArtwork,
        updateArtwork,
        deleteArtwork,
        reorderArtworks,
        addCategory,
        deleteCategory,
        updateHomeContent,
        updateContactInfo,
        updateShippingInfo,
        updateSiteSettings,
        resetToDefaults,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
