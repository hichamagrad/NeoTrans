import { Router } from 'express';
import { getClientInvoices, createInvoice } from '../controllers/InvoiceController';

const router = Router();

// GET /api/invoices?client_id=...
router.get('/', getClientInvoices);

// POST /api/invoices (For admin/system use)
router.post('/', createInvoice);

export default router;
