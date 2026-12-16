import { categories, getAllProducts } from '@/lib/data/products'
import { Plus, Edit, Eye, Box } from 'lucide-react'

export default function AdminProductsPage() {
  const products = getAllProducts()

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-charcoal">Products</h1>
        <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-accent-blue hover:bg-accent-blue-dark rounded-lg transition-colors">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <span className="px-3 py-1.5 text-xs font-medium bg-charcoal text-white rounded-lg">All</span>
        {categories.map(cat => (
          <span key={cat.code} className="px-3 py-1.5 text-xs font-medium bg-concrete-100 text-concrete-600 rounded-lg cursor-pointer hover:bg-concrete-200">
            {cat.name} ({cat.code})
          </span>
        ))}
      </div>

      {/* Products table */}
      <div className="bg-white border border-concrete-200 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-concrete-50 border-b border-concrete-200">
              <th className="text-left px-4 py-3 text-xs font-semibold text-concrete-500 uppercase tracking-wider">Product</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-concrete-500 uppercase tracking-wider">Code</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-concrete-500 uppercase tracking-wider">Category</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-concrete-500 uppercase tracking-wider">Status</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-concrete-500 uppercase tracking-wider">3D</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-concrete-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-concrete-100">
            {products.map(product => (
              <tr key={product.code} className="hover:bg-concrete-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="text-sm font-medium text-charcoal">{product.name}</div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-concrete-500 font-mono">{product.code}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-concrete-600">{product.category}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-0.5 text-[10px] font-medium rounded-full
                    ${product.featured ? 'bg-green-100 text-green-700' : 'bg-concrete-100 text-concrete-600'}`}>
                    {product.featured ? 'Featured' : 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {product.has3D && <Box className="w-4 h-4 text-accent-blue" />}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button className="p-1.5 text-concrete-400 hover:text-accent-blue rounded transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-concrete-400 hover:text-accent-blue rounded transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
