import React, { useState, useCallback, useMemo } from 'react';
import { SearchForm } from '../components/searchform';
import { BookCard } from '../components/bookcard';
import { executeCatalogQuery } from '../services/api';

const SearchPage = () => {
  const [collection, setCollection] = useState([]);
  const [runtimeStatus, setRuntimeStatus] = useState('idle');

  const processQueryRequest = useCallback(async (formValues) => {
    setRuntimeStatus('loading');
    try {
      const responseItems = await executeCatalogQuery(formValues);
      setCollection(responseItems);
      setRuntimeStatus('success');
    } catch {
      setRuntimeStatus('error');
    }
  }, []);

  const internalView = useMemo(() => {
    if (runtimeStatus === 'loading') return <p className="text-center text-sm text-text-muted py-12">Loading ...</p>;
    if (runtimeStatus === 'error') return <p className="text-center text-sm text-danger-main py-12">Something went wrong !</p>;
    if (runtimeStatus === 'success' && collection.length === 0) return <p className="text-center text-sm text-text-muted py-12">No Match Found.</p>;
    
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {collection.map(book => <BookCard key={book.id} data={book} />)}
      </div>
    );
  }, [runtimeStatus, collection]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-text-main mb-1.5">Search Books</h1>
        <p className="text-sm text-text-muted">Search the book you want.</p>
      </div>
      <SearchForm onTrigger={processQueryRequest} />
      {internalView}
    </div>
  );
};

export default SearchPage;