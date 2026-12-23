import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import { saasAPI } from '../../services/api';
import Button from '../common/Button';

const schema = yup.object({
  email: yup.string().required('Email is required').email('Invalid email address'),
}).required();

const NewsletterForm = () => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data) => {
    setLoading(true);
    const hasCustomApi = Boolean(import.meta.env.VITE_API_URL);

    try {
      if (hasCustomApi) {
        await saasAPI.subscribe(data.email);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 400));
        const subs = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
        if (subs.includes(data.email.toLowerCase())) {
          toast.success('You are already subscribed to our newsletter!');
          reset();
          return;
        }
        subs.push(data.email.toLowerCase());
        localStorage.setItem('newsletterSubscribers', JSON.stringify(subs));
      }
      toast.success('Successfully subscribed to newsletter!');
      reset();
    } catch (error) {
      toast.error(error.message || 'Failed to subscribe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      <div className="flex-1">
        <input
          type="email"
          {...register('email')}
          className="w-full px-4 py-3 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-cyan-600 outline-none"
          placeholder="Enter your email"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
      </div>
      <Button type="submit" variant="primary" disabled={loading}>
        {loading ? 'Subscribing...' : 'Subscribe'}
      </Button>
    </form>
  );
};

export default NewsletterForm;
