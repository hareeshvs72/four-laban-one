import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DESSERT_CATEGORIES,
  desserts as localDesserts,
} from '../models/dessertModel';

/**
 * Controller managing dessert category filtering, memoized queries,
 * backend API synchronization (with graceful local fallback), and
 * selected dessert tasting-note modal state.
 */
export function useDessertController() {
  const [allDesserts, setAllDesserts] = useState(localDesserts);
  const [categories, setCategories] = useState(DESSERT_CATEGORIES);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedDessert, setSelectedDessert] = useState(null);
  const [dataSource, setDataSource] = useState('local');

  // Hydrate desserts from the Express backend when available
  useEffect(() => {
    const controller = new AbortController();

    async function loadDesserts() {
      try {
        const response = await fetch('/api/desserts', {
          signal: controller.signal,
        });
        if (!response.ok) return;

        const payload = await response.json();
        if (Array.isArray(payload.desserts) && payload.desserts.length > 0) {
          setAllDesserts(payload.desserts);
          setDataSource('api');
        }
        if (Array.isArray(payload.categories) && payload.categories.length > 0) {
          setCategories(payload.categories);
        }
      } catch (err) {
        // Silently keep bundled local model when running client standalone
        if (err.name !== 'AbortError') {
          setDataSource('local');
        }
      }
    }

    loadDesserts();
    return () => controller.abort();
  }, []);

  const filteredDesserts = useMemo(() => {
    if (activeCategory === 'All') {
      return allDesserts;
    }
    return allDesserts.filter((item) => item.category === activeCategory);
  }, [allDesserts, activeCategory]);

  const categoryCounts = useMemo(() => {
    return categories.reduce((acc, category) => {
      acc[category] =
        category === 'All'
          ? allDesserts.length
          : allDesserts.filter((item) => item.category === category).length;
      return acc;
    }, {});
  }, [categories, allDesserts]);

  const handleCategoryChange = useCallback((category) => {
    setActiveCategory(category);
  }, []);

  const openDessert = useCallback((dessert) => {
    setSelectedDessert(dessert);
  }, []);

  const closeDessert = useCallback(() => {
    setSelectedDessert(null);
  }, []);

  return {
    categories,
    activeCategory,
    filteredDesserts,
    categoryCounts,
    totalCount: allDesserts.length,
    activeCount: filteredDesserts.length,
    dataSource,
    setActiveCategory: handleCategoryChange,
    selectedDessert,
    openDessert,
    closeDessert,
  };
}
