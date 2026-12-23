import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane } from 'react-icons/fa';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import { sendEmail, isEmailJSConfigured } from '../../services/emailService';
import { siteConfig } from '../../config/siteConfig';
import Button from '../common/Button';

const schema = yup.object({
  name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  email: yup.string().required('Email is required').email('Invalid email address'),
  subject: yup.string().required('Subject is required').min(5, 'Subject must be at least 5 characters'),
  message: yup.string().required('Message is required').min(20, 'Message must be at least 20 characters'),
}).required();

const encodeFormData = (data) =>
  Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');

const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      // 1. Submit to Netlify Forms when deployed on Netlify
      let netlifyDelivered = false;
      try {
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encodeFormData({
            'form-name': 'contact',
            ...data,
          }),
        });
        if (res.ok) {
          netlifyDelivered = true;
        }
      } catch {
        // Local dev / preview server does not handle POST /; fall through cleanly
      }

      // 2. Also send via EmailJS if configured with real keys
      if (isEmailJSConfigured) {
        const result = await sendEmail({
          to_email: siteConfig.email,
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
        });
        if (!result.success && !netlifyDelivered) {
          throw new Error(result.error);
        }
      }

      toast.success("Message sent successfully! I'll get back to you within 24 hours.");
      reset();
    } catch {
      toast.error('Failed to send message. Please try again or email directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don&apos;t fill this out: <input name="bot-field" />
        </label>
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">
            Your Name *
          </label>
          <input
            type="text"
            id="name"
            {...register('name')}
            className="w-full px-4 py-3 rounded-xl border border-white/[0.1] bg-[#09090B] text-white placeholder-zinc-500 focus:border-white/40 focus:ring-1 focus:ring-white/30 outline-none transition-all"
            placeholder="John Doe"
          />
          {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            {...register('email')}
            className="w-full px-4 py-3 rounded-xl border border-white/[0.1] bg-[#09090B] text-white placeholder-zinc-500 focus:border-white/40 focus:ring-1 focus:ring-white/30 outline-none transition-all"
            placeholder="john@example.com"
          />
          {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-zinc-300 mb-2">
          Subject *
        </label>
        <input
          type="text"
          id="subject"
          {...register('subject')}
          className="w-full px-4 py-3 rounded-xl border border-white/[0.1] bg-[#09090B] text-white placeholder-zinc-500 focus:border-white/40 focus:ring-1 focus:ring-white/30 outline-none transition-all"
          placeholder="Project Inquiry"
        />
        {errors.subject && <p className="text-red-400 text-xs mt-1.5">{errors.subject.message}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-zinc-300 mb-2">
          Message *
        </label>
        <textarea
          id="message"
          {...register('message')}
          rows="6"
          className="w-full px-4 py-3 rounded-xl border border-white/[0.1] bg-[#09090B] text-white placeholder-zinc-500 focus:border-white/40 focus:ring-1 focus:ring-white/30 outline-none transition-all resize-none"
          placeholder="Tell me about your project..."
        ></textarea>
        {errors.message && <p className="text-red-400 text-xs mt-1.5">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center gap-2.5 w-full md:w-auto px-7 py-3.5 bg-white text-[#09090B] rounded-xl font-medium text-sm hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <FaPaperPlane className="w-3.5 h-3.5" />
        {loading ? 'Sending...' : 'Send Message'}
      </button>
    </motion.form>
  );
};

export default ContactForm;
