import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import { sendAppointmentEmail } from '../../services/emailService';
import Button from '../common/Button';

const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().required('Email is required').email('Invalid email'),
  phone: yup.string().required('Phone is required').matches(/^[0-9]{10}$/, 'Invalid phone number'),
  doctor: yup.string().required('Please select a doctor'),
  date: yup.string().required('Date is required'),
  time: yup.string().required('Time is required'),
  reason: yup.string().required('Reason for visit is required'),
}).required();

const AppointmentForm = ({ doctors }) => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data) => {
    setLoading(true);
    
    const result = await sendAppointmentEmail(data);
    
    setLoading(false);

    if (result.success) {
      toast.success('Appointment booked! Check your email for confirmation.');
      reset();
    } else {
      toast.error('Failed to book appointment. Please call us directly.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Name *</label>
          <input
            type="text"
            {...register('name')}
            className="w-full px-4 py-3 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-600 outline-none"
            placeholder="Your name"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Email *</label>
          <input
            type="email"
            {...register('email')}
            className="w-full px-4 py-3 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-600 outline-none"
            placeholder="your@email.com"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Phone *</label>
          <input
            type="tel"
            {...register('phone')}
            className="w-full px-4 py-3 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-600 outline-none"
            placeholder="9876543210"
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Doctor *</label>
          <select
            {...register('doctor')}
            className="w-full px-4 py-3 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-600 outline-none"
          >
            <option value="">Select doctor</option>
            {doctors.map(doc => (
              <option key={doc.id} value={doc.name}>{doc.name} - {doc.specialty}</option>
            ))}
          </select>
          {errors.doctor && <p className="text-red-500 text-sm mt-1">{errors.doctor.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Date *</label>
          <input
            type="date"
            {...register('date')}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-600 outline-none"
          />
          {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Time *</label>
          <select
            {...register('time')}
            className="w-full px-4 py-3 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-600 outline-none"
          >
            <option value="">Select time</option>
            <option value="9:00 AM">9:00 AM</option>
            <option value="10:00 AM">10:00 AM</option>
            <option value="11:00 AM">11:00 AM</option>
            <option value="2:00 PM">2:00 PM</option>
            <option value="3:00 PM">3:00 PM</option>
            <option value="4:00 PM">4:00 PM</option>
            <option value="5:00 PM">5:00 PM</option>
          </select>
          {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Reason for Visit *</label>
        <textarea
          {...register('reason')}
          rows="3"
          className="w-full px-4 py-3 rounded-lg border dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-600 outline-none resize-none"
          placeholder="Describe your symptoms or reason for visit"
        ></textarea>
        {errors.reason && <p className="text-red-500 text-sm mt-1">{errors.reason.message}</p>}
      </div>

      <Button type="submit" variant="primary" disabled={loading} className="w-full">
        {loading ? 'Booking...' : 'Book Appointment'}
      </Button>
    </form>
  );
};

export default AppointmentForm;
