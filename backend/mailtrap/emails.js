import { MailtrapClient } from 'mailtrap';
import { VERIFICATION_EMAIL_TEMPLATE, PASSWORD_RESET_REQUEST_TEMPLATE, PASSWORD_RESET_SUCCESS_TEMPLATE } from './emailTemplates.js';
import {mailtrapClient, sender} from './mailtrap.config.js';
import { response } from 'express';
import { User } from '../models/user.model.js';

export const sendVerificationEmail = async (email, verificationToken) => {
       const recipient = [{email}]

       try {
        const response = await mailtrapClient.send({
            from:sender,
            to:recipient,
            subject:"Verify your email",
            html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
            category: "Email Verification"
        })

        console.log("Email sent successfully", response)
       }
       catch (error) {
       console.error(`Error sending verification email`, error);
       throw new Error(`Error sending verification email: ${error}`);
       }
}

export const sendWelcomeEmail = async (email, name) => {
    const recipient = [{email}];
    try{
        const response = await mailtrapClient.send({
            from:sender,
            to:recipient,
            template_uuid:"63ccc110-b398-4fc9-b828-4a7fc046601c",
            template_variables: {
                "name": name,
      "company_info_name": "Auth-Project"
            }
        })
        console.log("Welcome email sent successfully", response);

    }
    catch(error){
        console.error(`Error sending welcome email`, error);
        throw new Error(`Error sending welcome email: ${error}`);
    }
}

export const sendPasswordResetEmail = async (email, resetToken) => {
    const recipient = [{email}];
try{
    const response = await mailtrapClient.send({
      from: sender,
      to: recipient,
      subject: "Reset password",
      html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", `${process.env.CLIENT_URL}${resetToken}`),
      category: "Email reset password"
    });
    console.log("Reset password email sent successfully", response);
}
catch(error){
     console.log("Error when sending email reset password", error);
     throw new Error(`Error when sending email reset password ${error}`);
}
}

export const sendPasswordResetSuccess = async (email) => {
    try{

    const recipient = [{email}];

    const response = await mailtrapClient.send({
        from:sender,
        to: recipient,
        subject:"Password reset success",
        html: PASSWORD_RESET_SUCCESS_TEMPLATE,
        category: "Reset success"
    });

    console.log("Reset success email sent successfully", response);
    }
    catch(error){
       console.log("Error when sending reset success password email", error);
       throw new Error (`Error when sending reset success password email ${error}`);
    }
}