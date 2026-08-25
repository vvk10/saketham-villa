import { Request, Response } from 'express';

export const createEnquiry = (req: Request, res: Response) => {
  const { name, phone, checkIn, checkOut, guests, message } = req.body;

  if (!name || !phone || !checkIn || !checkOut || !guests) {
    return res.status(400).json({ status: 'error', message: 'Missing required fields' });
  }

  // TODO: Add database logic here later
  console.log('New Enquiry:', { name, phone, checkIn, checkOut, guests, message });

  res.status(201).json({
    status: 'success',
    message: 'Enquiry received successfully',
  });
};
