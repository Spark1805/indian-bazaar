import { useState } from 'react';
import { Download, FileText, Printer, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

const InvoiceDownload = ({ order, user }) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateInvoice = () => {
    setIsGenerating(true);
    
    // Create invoice content
    const invoiceContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Invoice - ${order.orderId}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; margin-bottom: 30px; }
          .company-info { background: #f8f9fa; padding: 20px; margin-bottom: 20px; }
          .invoice-details { display: flex; justify-content: space-between; margin-bottom: 30px; }
          .items-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
          .items-table th, .items-table td { border: 1px solid #ddd; padding: 12px; text-align: left; }
          .items-table th { background-color: #f8f9fa; }
          .total-section { text-align: right; margin-top: 20px; }
          .footer { margin-top: 40px; text-align: center; color: #666; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>INVOICE</h1>
          <h2>Indian Bazaar</h2>
          <p>Your Trusted Online Shopping Destination</p>
        </div>
        
        <div class="company-info">
          <h3>Company Information</h3>
          <p><strong>Indian Bazaar Pvt. Ltd.</strong></p>
          <p>KL University, Vaddeswaram</p>
          <p>Guntur, Andhra Pradesh - 522302</p>
          <p>Phone: +91 7032709601</p>
          <p>Email: sathyamurthichitti@gmail.com</p>
          <p>GST No: 37AABCI1234C1Z5</p>
        </div>
        
        <div class="invoice-details">
          <div>
            <h3>Bill To:</h3>
            <p><strong>${user?.name || 'Customer'}</strong></p>
            <p>${user?.email || ''}</p>
            <p>${user?.phone || ''}</p>
          </div>
          <div>
            <h3>Invoice Details:</h3>
            <p><strong>Invoice No:</strong> INV-${order.orderId}</p>
            <p><strong>Order ID:</strong> ${order.orderId}</p>
            <p><strong>Transaction ID:</strong> ${order.transactionId}</p>
            <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
            <p><strong>Payment Method:</strong> ${order.paymentMethod === 'netbanking' ? 'Net Banking' : order.paymentMethod === 'upi' ? 'UPI' : 'Debit Card'}</p>
          </div>
        </div>
        
        <table class="items-table">
          <thead>
            <tr>
              <th>Item Description</th>
              <th>Quantity</th>
              <th>Unit Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${order.items?.map(item => `
              <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>₹${item.price.toLocaleString()}</td>
                <td>₹${(item.price * item.quantity).toLocaleString()}</td>
              </tr>
            `).join('') || `
              <tr>
                <td colspan="4">No items found</td>
              </tr>
            `}
          </tbody>
        </table>
        
        <div class="total-section">
          <p><strong>Subtotal: ₹${order.amount?.toLocaleString() || '0'}</strong></p>
          <p>GST (18%): ₹${((order.amount || 0) * 0.18).toLocaleString()}</p>
          <p>Shipping: Free</p>
          <h3>Total Amount: ₹${((order.amount || 0) * 1.18).toLocaleString()}</h3>
        </div>
        
        <div class="footer">
          <p>Thank you for shopping with Indian Bazaar!</p>
          <p>For any queries, contact us at sathyamurthichitti@gmail.com</p>
        </div>
      </body>
      </html>
    `;

    // Create and download the invoice
    const blob = new Blob([invoiceContent], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Invoice-${order.orderId}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    setIsGenerating(false);
    toast.success('Invoice downloaded successfully!');
  };

  const printInvoice = () => {
    const printWindow = window.open('', '_blank');
    const invoiceContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Invoice - ${order.orderId}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; margin-bottom: 30px; }
          .company-info { background: #f8f9fa; padding: 20px; margin-bottom: 20px; }
          .invoice-details { display: flex; justify-content: space-between; margin-bottom: 30px; }
          .items-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
          .items-table th, .items-table td { border: 1px solid #ddd; padding: 12px; text-align: left; }
          .items-table th { background-color: #f8f9fa; }
          .total-section { text-align: right; margin-top: 20px; }
          .footer { margin-top: 40px; text-align: center; color: #666; }
          @media print {
            body { margin: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>INVOICE</h1>
          <h2>Indian Bazaar</h2>
          <p>Your Trusted Online Shopping Destination</p>
        </div>
        
        <div class="company-info">
          <h3>Company Information</h3>
          <p><strong>Indian Bazaar Pvt. Ltd.</strong></p>
          <p>KL University, Vaddeswaram</p>
          <p>Guntur, Andhra Pradesh - 522302</p>
          <p>Phone: +91 7032709601</p>
          <p>Email: sathyamurthichitti@gmail.com</p>
          <p>GST No: 37AABCI1234C1Z5</p>
        </div>
        
        <div class="invoice-details">
          <div>
            <h3>Bill To:</h3>
            <p><strong>${user?.name || 'Customer'}</strong></p>
            <p>${user?.email || ''}</p>
            <p>${user?.phone || ''}</p>
          </div>
          <div>
            <h3>Invoice Details:</h3>
            <p><strong>Invoice No:</strong> INV-${order.orderId}</p>
            <p><strong>Order ID:</strong> ${order.orderId}</p>
            <p><strong>Transaction ID:</strong> ${order.transactionId}</p>
            <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
            <p><strong>Payment Method:</strong> ${order.paymentMethod === 'netbanking' ? 'Net Banking' : order.paymentMethod === 'upi' ? 'UPI' : 'Debit Card'}</p>
          </div>
        </div>
        
        <table class="items-table">
          <thead>
            <tr>
              <th>Item Description</th>
              <th>Quantity</th>
              <th>Unit Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${order.items?.map(item => `
              <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>₹${item.price.toLocaleString()}</td>
                <td>₹${(item.price * item.quantity).toLocaleString()}</td>
              </tr>
            `).join('') || `
              <tr>
                <td colspan="4">No items found</td>
              </tr>
            `}
          </tbody>
        </table>
        
        <div class="total-section">
          <p><strong>Subtotal: ₹${order.amount?.toLocaleString() || '0'}</strong></p>
          <p>GST (18%): ₹${((order.amount || 0) * 0.18).toLocaleString()}</p>
          <p>Shipping: Free</p>
          <h3>Total Amount: ₹${((order.amount || 0) * 1.18).toLocaleString()}</h3>
        </div>
        
        <div class="footer">
          <p>Thank you for shopping with Indian Bazaar!</p>
          <p>For any queries, contact us at sathyamurthichitti@gmail.com</p>
        </div>
        
        <div class="no-print" style="margin-top: 20px; text-align: center;">
          <button onclick="window.print()" style="background: #f97316; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer;">Print Invoice</button>
        </div>
      </body>
      </html>
    `;

    printWindow.document.write(invoiceContent);
    printWindow.document.close();
    printWindow.focus();
  };

  const emailInvoice = () => {
    const subject = `Invoice for Order ${order.orderId}`;
    const body = `Dear ${user?.name || 'Customer'},

Please find attached your invoice for order ${order.orderId}.

Order Details:
- Order ID: ${order.orderId}
- Transaction ID: ${order.transactionId}
- Amount: ₹${order.amount?.toLocaleString() || '0'}
- Payment Method: ${order.paymentMethod === 'netbanking' ? 'Net Banking' : order.paymentMethod === 'upi' ? 'UPI' : 'Debit Card'}

Thank you for shopping with Indian Bazaar!

Best regards,
Indian Bazaar Team`;

    const mailtoLink = `mailto:${user?.email || ''}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <FileText className="h-5 w-5 mr-2" />
          Invoice & Documents
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={generateInvoice}
          disabled={isGenerating}
          className="flex items-center justify-center space-x-2 bg-orange-600 text-white px-4 py-3 rounded-lg hover:bg-orange-700 transition-colors disabled:opacity-50"
        >
          <Download className="h-5 w-5" />
          <span>{isGenerating ? 'Generating...' : 'Download Invoice'}</span>
        </button>

        <button
          onClick={printInvoice}
          className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Printer className="h-5 w-5" />
          <span>Print Invoice</span>
        </button>

        <button
          onClick={emailInvoice}
          className="flex items-center justify-center space-x-2 bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors"
        >
          <Mail className="h-5 w-5" />
          <span>Email Invoice</span>
        </button>
      </div>

      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-2">Invoice Details</h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-600">Invoice No:</p>
            <p className="font-medium">INV-{order.orderId}</p>
          </div>
          <div>
            <p className="text-gray-600">Date:</p>
            <p className="font-medium">{new Date().toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-gray-600">Amount:</p>
            <p className="font-medium">₹{order.amount?.toLocaleString() || '0'}</p>
          </div>
          <div>
            <p className="text-gray-600">GST (18%):</p>
            <p className="font-medium">₹{((order.amount || 0) * 0.18).toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceDownload;