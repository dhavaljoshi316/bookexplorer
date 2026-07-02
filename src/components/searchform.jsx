import React, { useState } from 'react';

export const SearchForm = React.memo(({ onTrigger }) => {
  const [fields, setFields] = useState({ title: '', author: '', genre: '' });
  const [alert, setAlert] = useState('');

  const handleInput = (e) => {
    setFields(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (alert) setAlert('');
  };

  const handleVerification = (e) => {
    e.preventDefault();
    if (!fields.title.trim() && !fields.author.trim() && !fields.genre.trim()) {
      setAlert('Provide data in atleast one field');
      return;
    }
    onTrigger(fields);
  };

  return (
    <form onSubmit={handleVerification} className="bg-bg-surface p-6 rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgb(121,136,190,0.03)] mb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-xs font-medium text-text-muted mb-1.5 pl-1">Title</label>
          <input name="title" value={fields.title} onChange={handleInput} placeholder="enter book title" className="w-full text-sm bg-bg-surface border border-gray-200 rounded-xl px-4 py-2.5 focus:border-brand focus:ring-3 focus:ring-brand-light outline-none transition-all" />
        </div>
        <div>
          <label className="block text-xs font-medium text-text-muted mb-1.5 pl-1">Author</label>
          <input name="author" value={fields.author} onChange={handleInput} placeholder="enter author name" className="w-full text-sm bg-bg-surface border border-gray-200 rounded-xl px-4 py-2.5 focus:border-brand focus:ring-3 focus:ring-brand-light outline-none transition-all" />
        </div>
        <div>
          <label className="block text-xs font-medium text-text-muted mb-1.5 pl-1">Genre</label>
          <input name="genre" value={fields.genre} onChange={handleInput} placeholder="enter book genre" className="w-full text-sm bg-bg-surface border border-gray-200 rounded-xl px-4 py-2.5 focus:border-brand focus:ring-3 focus:ring-brand-light outline-none transition-all" />
        </div>
        <button type="submit" className="w-full bg-brand text-white text-sm font-medium py-2.5 rounded-xl cursor-pointer hover:opacity-95 transition-opacity">
          Search Records
        </button>
      </div>
      {alert && <p className="text-xs text-danger-main mt-3 pl-1">{alert}</p>}
    </form>
  );
});

SearchForm.displayName = 'SearchForm';