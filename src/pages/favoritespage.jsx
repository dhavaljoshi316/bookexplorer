import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { BookCard } from '../components/bookcard';
import { patchMetadata } from '../store/favoritesslice';

const FavoritesPage = () => {
  const dispatch = useDispatch();
  const itemsList = useSelector(state => state.favorites.items);
  const [selectedId, setSelectedId] = useState(null);
  const [metaInputs, setMetaInputs] = useState({ notes: '', tags: '' });

  const configureEditorState = (bookObj) => {
    setSelectedId(bookObj.id);
    setMetaInputs({ notes: bookObj.customNotes || '', tags: bookObj.customTags || '' });
  };

  const dispatchUpdateData = (id) => {
    dispatch(patchMetadata({ id, notes: metaInputs.notes, tags: metaInputs.tags }));
    setSelectedId(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-text-main mb-1.5">Saved Collection</h1>
        <p className="text-sm text-text-muted">All Your favourite books you saved.</p>
      </div>

      {itemsList.length === 0 ? (
        <p className="text-center text-sm text-text-muted py-16">No Data Found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {itemsList.map(book => (
            <div key={book.id} className="flex flex-col gap-3">
              <BookCard data={book} />
              <div className="bg-bg-surface border border-gray-100 rounded-2xl p-4 shadow-sm">
                {selectedId === book.id ? (
                  <div className="flex flex-col gap-2.5">
                    <input className="w-full text-xs bg-bg-surface border border-gray-200 rounded-lg px-3 py-2 outline-none" value={metaInputs.tags} onChange={e => setMetaInputs(p => ({ ...p, tags: e.target.value }))} placeholder="label tags..." />
                    <textarea className="w-full text-xs bg-bg-surface border border-gray-200 rounded-lg px-3 py-2 outline-none resize-none h-14" value={metaInputs.notes} onChange={e => setMetaInputs(p => ({ ...p, notes: e.target.value }))} placeholder="notes" />
                    <button className="w-full bg-brand text-white text-xs py-2 rounded-lg cursor-pointer font-medium" onClick={() => dispatchUpdateData(book.id)}>Commit Updates</button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {book.customTags && <span className="inline-block text-[10px] font-semibold uppercase tracking-wider bg-brand-light text-brand px-2 py-0.5 rounded-md">{book.customTags}</span>}
                    {book.customNotes && <p className="text-xs italic text-text-main bg-gray-50 p-2 rounded-lg border-l-2 border-brand/40">"{book.customNotes}"</p>}
                    <button className="w-full bg-brand-light text-brand text-xs py-2 rounded-lg font-medium hover:bg-gray-200/50 transition-colors cursor-pointer" onClick={() => configureEditorState(book)}>Edit Annotation</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;