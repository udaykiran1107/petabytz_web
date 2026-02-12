import type { Express } from "express";
import type { Server } from "http";
import { sendContactEmail } from "./email";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      
      // Send email instead of storing in database
      const emailSent = await sendContactEmail({
        name: input.name,
        email: input.email,
        company: input.company ?? undefined,
        message: input.message,
      });

      if (emailSent) {
        res.status(201).json({
          success: true,
          message: 'Your message has been sent successfully!',
        });
      } else {
        res.status(500).json({
          success: false,
          message: 'Failed to send email. Please try again later.',
        });
      }
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
