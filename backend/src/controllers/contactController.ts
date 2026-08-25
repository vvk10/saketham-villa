import { Request, Response } from 'express';

export const submitContact = (req: Request, res: Response) => {
  const { name, phone, email, message } = req.body;

  if (!name || !phone || !message) {
    return res.status(400).json({ status: 'error', message: 'Missing required fields' });
  }

  // TODO: Add database/email logic here later
  console.log('New Contact Submission:', { name, phone, email, message });

  res.status(201).json({
    status: 'success',
    message: 'Message received successfully',
  });
};
