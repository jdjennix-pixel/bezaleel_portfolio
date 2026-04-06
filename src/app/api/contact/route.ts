import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { firstName, lastName, email, country, companyType, message, services } = body;

        // Check required fields
        if (!firstName || !email || !message) {
            return NextResponse.json(
                { error: 'Missing required fields (First Name, Email, Message)' },
                { status: 400 }
            );
        }

        // Transporter setup
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: Number(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        // Email content
        const mailOptions = {
            from: process.env.SMTP_FROM || process.env.SMTP_USER,
            to: process.env.SMTP_TO || 'bezaleelaicreation@gmail.com',
            subject: `New Inquiry from ${firstName} ${lastName || ''}`,
            text: `
                Name: ${firstName} ${lastName || ''}
                Email: ${email}
                Country: ${country || 'N/A'}
                Company Type: ${companyType || 'N/A'}
                Services: ${services ? services.join(', ') : 'N/A'}
                Message: ${message}
            `,
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
                    <h2 style="color: #F2AF1B;">New Project Inquiry</h2>
                    <p><strong>Name:</strong> ${firstName} ${lastName || ''}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Country:</strong> ${country || 'N/A'}</p>
                    <p><strong>Company Type:</strong> ${companyType || 'N/A'}</p>
                    <p><strong>Services:</strong> ${services ? services.join(', ') : 'N/A'}</p>
                    <p><strong>Message:</strong></p>
                    <p style="background: #f9f9f9; padding: 15px; border-radius: 5px;">${message.replace(/\n/g, '<br>')}</p>
                </div>
            `,
        };

        // Send email
        await transporter.sendMail(mailOptions);

        return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
    } catch (error: any) {
        console.error('Email error:', error);
        return NextResponse.json(
            { error: 'Failed to send email. Check API configuration.' },
            { status: 500 }
        );
    }
}
