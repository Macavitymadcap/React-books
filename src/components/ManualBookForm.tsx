import { useState } from 'react';
import type { BookFormData } from '@/types';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

interface ManualBookFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (bookData: BookFormData) => void;
}

export function ManualBookForm({ isOpen, onClose, onSave }: ManualBookFormProps) {
  const [formData, setFormData] = useState<BookFormData>({
    title: '',
    author: '',
    isbn: '',
    publisher: '',
    publishedDate: '',
    description: '',
    pageCount: undefined,
    read: false,
    location: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.author) {
      onSave({
        ...formData,
        pageCount: formData.pageCount ? Number(formData.pageCount) : undefined,
      });
      handleClose();
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      author: '',
      isbn: '',
      publisher: '',
      publishedDate: '',
      description: '',
      pageCount: undefined,
      read: false,
      location: '',
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Add Book Manually">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />

        <Input
          label="Author"
          type="text"
          value={formData.author}
          onChange={(e) => setFormData({ ...formData, author: e.target.value })}
          required
        />

        <Input
          label="ISBN"
          type="text"
          value={formData.isbn}
          onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
        />

        <Input
          label="Publisher"
          type="text"
          value={formData.publisher}
          onChange={(e) => setFormData({ ...formData, publisher: e.target.value })}
        />

        <Input
          label="Published Date"
          type="text"
          value={formData.publishedDate}
          onChange={(e) => setFormData({ ...formData, publishedDate: e.target.value })}
          placeholder="e.g., 2024 or 2024-01-15"
        />

        <Input
          label="Page Count"
          type="number"
          value={formData.pageCount || ''}
          onChange={(e) =>
            setFormData({
              ...formData,
              pageCount: e.target.value ? Number(e.target.value) : undefined,
            })
          }
        />

        <div>
          <label className="block text-sm font-medium text-dark-text-secondary mb-1">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full border border-dark-border bg-dark-bg text-dark-text-primary rounded-lg px-4 py-2 h-24 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <Input
          label="Location"
          type="text"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          placeholder="e.g., Living room shelf, Bedroom nightstand"
        />

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="read-checkbox"
            checked={formData.read}
            onChange={(e) => setFormData({ ...formData, read: e.target.checked })}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-amber-500"
          />
          <label
            htmlFor="read-checkbox"
            className="text-sm font-medium text-dark-text-secondary"
          >
            I have read this book
          </label>
        </div>

        <div className="flex gap-2 pt-4">
          <Button type="submit" variant="success" className="flex-1">
            Add Book
          </Button>
          <Button
            type="button"
            onClick={handleClose}
            className="flex-1 bg-slate-700 text-dark-text-primary hover:bg-slate-600"
          >
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}
