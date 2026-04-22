import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera } from 'lucide-react';

export default function SellForm() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState<'new' | 'like-new' | 'good' | 'fair'>('good');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // TODO: Submit to API
    setTimeout(() => {
      setLoading(false);
      navigate('/');
    }, 1000);
  };

  return (
    <div className="pb-20">
      <div className="bg-white p-4 border-b border-gray-200">
        <h1 className="text-lg font-bold">Sell Item</h1>
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        <div>
          <label className="text-sm text-gray-600 mb-1 block">Photos</label>
          <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
            <Camera size={48} className="text-gray-400" />
          </div>
        </div>

        <div>
          <label className="text-sm text-gray-600 mb-1 block">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="What are you selling?"
            required
          />
        </div>

        <div>
          <label className="text-sm text-gray-600 mb-1 block">Price (THB)</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg"
            placeholder="0"
            required
          />
        </div>

        <div>
          <label className="text-sm text-gray-600 mb-1 block">Condition</label>
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value as any)}
            className="w-full p-3 border border-gray-300 rounded-lg bg-white"
          >
            <option value="new">มือหนึ่ง</option>
            <option value="like-new">ใช้น้อย</option>
            <option value="good">สภาพดี</option>
            <option value="fair">สภาพพอใช้</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-600 mb-1 block">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg h-32"
            placeholder="Describe your item..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-500 text-white py-3 rounded-lg font-medium disabled:bg-gray-400"
        >
          {loading ? 'Posting...' : 'Post Listing'}
        </button>
      </form>
    </div>
  );
}
