import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { 
  Plus,
  Trash2,
  Send,
  Eye,
  Download,
  Copy,
  DollarSign,
  Calendar,
  User,
  FileText,
  Check
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface QuotationItem {
  id: number;
  description: string;
  quantity: number;
  unitCost: number;
  clientPrice: number;
}

export function QuotationBuilder() {
  const navigate = useNavigate();
  const [items, setItems] = useState<QuotationItem[]>([
    { id: 1, description: 'Accommodation - Paradise Island Resort (4 nights)', quantity: 1, unitCost: 3200, clientPrice: 3800 },
    { id: 2, description: 'Airport Transfer (Round Trip)', quantity: 2, unitCost: 125, clientPrice: 180 },
    { id: 3, description: 'Sunset Cruise with Dinner', quantity: 2, unitCost: 150, clientPrice: 200 },
    { id: 4, description: 'Snorkeling Excursion', quantity: 2, unitCost: 80, clientPrice: 120 },
  ]);

  const [taxRate, setTaxRate] = useState(10);
  const [serviceFee, setServiceFee] = useState(200);

  const totalCost = items.reduce((sum, item) => sum + (item.unitCost * item.quantity), 0);
  const totalClientPrice = items.reduce((sum, item) => sum + (item.clientPrice * item.quantity), 0);
  const tax = (totalClientPrice * taxRate) / 100;
  const finalTotal = totalClientPrice + tax + serviceFee;
  const totalProfit = totalClientPrice - totalCost;
  const profitMargin = ((totalProfit / totalClientPrice) * 100).toFixed(1);

  return (
    <div className="flex h-full bg-gray-50">
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-gray-900">Quotation Builder</h1>
              <p className="text-gray-600">Create and send professional quotations to clients</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg">
                <Eye className="w-4 h-4" />
                Preview
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
              <button className="flex items-center gap-2 px-6 py-2 bg-teal-600 text-white hover:bg-teal-700 rounded-lg">
                <Send className="w-4 h-4" />
                Send to Client
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-3 gap-6">
            {/* Main Form */}
            <div className="col-span-2 space-y-6">
              {/* Basic Information */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-4">Basic Information</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Quotation Title</label>
                    <input
                      type="text"
                      defaultValue="Maldives Honeymoon Package"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Quote Number</label>
                    <input
                      type="text"
                      defaultValue="QT-2025-001"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Client</label>
                    <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600">
                      <option>Sarah Johnson</option>
                      <option>Michael Chen</option>
                      <option>Emma Williams</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Valid Until</label>
                    <input
                      type="date"
                      defaultValue="2025-12-31"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                  </div>
                </div>
              </div>

              {/* Line Items */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-gray-900">Items & Services</h2>
                  <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white hover:bg-teal-700 rounded-lg">
                    <Plus className="w-4 h-4" />
                    Add Item
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 text-gray-700">Description</th>
                        <th className="text-center py-3 text-gray-700 w-20">Qty</th>
                        <th className="text-right py-3 text-gray-700 w-32">Cost</th>
                        <th className="text-right py-3 text-gray-700 w-32">Client Price</th>
                        <th className="text-right py-3 text-gray-700 w-32">Total</th>
                        <th className="w-10"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item) => (
                        <tr key={item.id} className="border-b border-gray-100">
                          <td className="py-3">
                            <input
                              type="text"
                              value={item.description}
                              className="w-full px-2 py-1 border border-gray-200 rounded focus:outline-none focus:ring-2 focus:ring-teal-600"
                            />
                          </td>
                          <td className="py-3">
                            <input
                              type="number"
                              value={item.quantity}
                              className="w-full px-2 py-1 border border-gray-200 rounded text-center focus:outline-none focus:ring-2 focus:ring-teal-600"
                            />
                          </td>
                          <td className="py-3 text-right">
                            <input
                              type="number"
                              value={item.unitCost}
                              className="w-full px-2 py-1 border border-gray-200 rounded text-right focus:outline-none focus:ring-2 focus:ring-teal-600"
                            />
                          </td>
                          <td className="py-3 text-right">
                            <input
                              type="number"
                              value={item.clientPrice}
                              className="w-full px-2 py-1 border border-gray-200 rounded text-right focus:outline-none focus:ring-2 focus:ring-teal-600"
                            />
                          </td>
                          <td className="py-3 text-right text-gray-900">
                            ${(item.clientPrice * item.quantity).toLocaleString()}
                          </td>
                          <td className="py-3">
                            <button className="text-gray-400 hover:text-red-600">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Additional Charges */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-4">Additional Charges & Fees</h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-4">
                    <label className="flex-1 text-gray-700">Tax Rate (%)</label>
                    <input
                      type="number"
                      value={taxRate}
                      onChange={(e) => setTaxRate(Number(e.target.value))}
                      className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                    <span className="w-32 text-right text-gray-900">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <label className="flex-1 text-gray-700">Service Fee</label>
                    <input
                      type="number"
                      value={serviceFee}
                      onChange={(e) => setServiceFee(Number(e.target.value))}
                      className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
                    />
                    <span className="w-32 text-right text-gray-900">${serviceFee.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Terms & Notes */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-gray-900 mb-4">Terms & Conditions</h2>
                <textarea
                  placeholder="Enter payment terms, cancellation policy, and other conditions..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 min-h-32 resize-none"
                  defaultValue="• 50% deposit required to confirm booking&#10;• Balance due 30 days before travel&#10;• Cancellation within 7 days: full refund&#10;• Cancellation within 48 hours: 50% refund&#10;• No refund for cancellations within 24 hours"
                />
              </div>
            </div>

            {/* Summary Panel */}
            <div className="space-y-6">
              {/* Totals */}
              <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-6">
                <h2 className="text-gray-900 mb-4">Summary</h2>
                
                <div className="space-y-3 mb-4 pb-4 border-b border-gray-200">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${totalClientPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax ({taxRate}%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Service Fee</span>
                    <span>${serviceFee.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between text-gray-900 mb-6">
                  <span>Total Amount</span>
                  <span className="text-2xl">${finalTotal.toLocaleString()}</span>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">Your Cost</span>
                    <span className="text-gray-900">${totalCost.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">Profit</span>
                    <span className="text-green-600">${totalProfit.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Margin</span>
                    <span className="text-green-600">{profitMargin}%</span>
                  </div>
                </div>

                <button className="w-full bg-teal-600 text-white px-4 py-3 rounded-lg hover:bg-teal-700 flex items-center justify-center gap-2 mb-3">
                  <Send className="w-4 h-4" />
                  Send to Client
                </button>
                <button className="w-full border border-gray-300 text-gray-700 px-4 py-3 rounded-lg hover:bg-gray-50">
                  Save as Draft
                </button>
              </div>

              {/* Payment Options */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-gray-900 mb-4">Payment Options</h3>
                <div className="space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="mt-1 w-5 h-5 text-teal-600 rounded focus:ring-2 focus:ring-teal-600"
                    />
                    <div>
                      <p className="text-gray-900">Enable Online Payment</p>
                      <p className="text-gray-600">Allow clients to pay via Stripe/PayPal</p>
                    </div>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-1 w-5 h-5 text-teal-600 rounded focus:ring-2 focus:ring-teal-600"
                    />
                    <div>
                      <p className="text-gray-900">Deposit Option</p>
                      <p className="text-gray-600">Accept partial payment upfront</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button 
                    onClick={() => navigate('/dashboard/itinerary-builder')}
                    className="w-full flex items-center gap-2 px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg"
                  >
                    <FileText className="w-4 h-4" />
                    View Itinerary
                  </button>
                  <button className="w-full flex items-center gap-2 px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg">
                    <Copy className="w-4 h-4" />
                    Duplicate Quote
                  </button>
                  <button className="w-full flex items-center gap-2 px-4 py-2 border border-gray-300 hover:bg-gray-50 rounded-lg">
                    <Download className="w-4 h-4" />
                    Export as PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
