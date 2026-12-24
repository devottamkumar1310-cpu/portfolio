import { Resend } from 'resend';
import type { Request, Response } from 'express';
import { guard } from '../backend/guard.js';

const allow = guard(45);

function validContact(req: Request, res: Response) {
  const { name, company = '', email, message } = req.body;
  if (![name, email, company, message].every(s => typeof s === 'string') ||
      !name.trim() || !message.trim() || message.length > 5000 ||
      [name, email, company].some(s => s.length > 200 || /[\r\n\0]/.test(s)) ||
      !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    res.status(400).json({error:'Check your name, email and message.'});
    return false;
  }
  return true;
}

export default async function contact(req: Request, res: Response) {
  if (!allow(req,res,() => validContact(req,res))) return;
  const { name, company = '', email, message } = req.body;
  if (!process.env.RESEND_API_KEY) {
    return res.status(503).json({error:'Email unavailable. Please use the direct email link.'});
  }
  try {
    const {error} = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: process.env.EMAIL_FROM || 'contact@devottamkumar.in',
      to: process.env.CONTACT_EMAIL || 'devottamkumar7@gmail.com',
      replyTo: email,
      subject: 'New portfolio contact',
      text: ['Name: '+name.trim(), 'Email: '+email, 'Company: '+company.trim(), '', message.trim()].join('\n')
    });
    if (!error) return res.status(200).json({success:true});
  } catch {
    // Never log submissions, SDK payloads or provider errors.
  }
  return res.status(502).json({error:'Delivery failed. Please use the direct email link.'});
}
