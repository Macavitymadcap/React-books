import { useState, useEffect } from 'react';
import type { Book } from '@/types';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

interface EditBookFormProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (book: Book) => void;
}

export function EditBookForm({ book, isOpen, onClose, onSave }: EditBookFormProps) {
  const [formData, setFormData] = useState<Book | null>(null);

  useEffect(() => {
    if (book) {
      setFormData(book);
    }
  }, [book]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData && formData.title && formData.author) {
      onSave(formData);
      onClose();
    }
  };

  if (!formData) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Book">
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
          value={formData.isbn || ''}
          onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
        />

        <Input
          label="Publisher"
          type="text"
          value={formData.publisher || ''}
          onChange={(e) => setFormData({ ...formData, publisher: e.target.value })}
        />

        <Input
          label="Published Date"
          type="text"
          value={formData.publishedDate || ''}
          onChange={(e) =>
            setFormData({ ...formData, publishedDate: e.target.value })
          }
        />

        <Input
          label="Page Count"
          type="number"
          value={formData.pageCount || ''}
          onChange={(e) =>
            setFormData({
              ...formData,
              pageCount: e.target.value ? Number(e.target.value) : null,
            })
          }
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={formData.description || ''}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="w-full border border-gray-300 rounded-lg px-4 py-2 h-24 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <Input
          label="Location"
          type="text"
          value={formData.location || ''}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          placeholder="e.g., Living room shelf, Bedroom nightstand"
        />

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="edit-read-checkbox"
            checked={formData.read}
            onChange={(e) => setFormData({ ...formData, read: e.target.checked })}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-amber-500"
          />
          <label
            htmlFor="edit-read-checkbox"
            className="text-sm font-medium text-gray-700"
          >
            I have read this book
          </label>
        </div>

        <div className="flex gap-2 pt-4">
          <Button type="submit" variant="secondary" className="flex-1">
            Save Changes
          </Button>
          <Button
            type="button"
            onClick={onClose}
            className="flex-1 bg-gray-300 text-gray-700 hover:bg-gray-400"
          >
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}