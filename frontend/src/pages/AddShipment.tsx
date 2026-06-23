import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowLeft, Save } from 'lucide-react'

const schema = z.object({
  senderName: z.string().min(2, 'Required'),
  senderPhone: z.string().min(10, 'Valid phone required'),
  receiverName: z.string().min(2, 'Required'),
  receiverPhone: z.string().min(10, 'Valid phone required'),
  origin: z.string().min(2, 'Required'),
  destination: z.string().min(2, 'Required'),
  packageType: z.string().min(1, 'Required'),
  weight: z.string().min(1, 'Required'),
  status: z.string().min(1, 'Required'),
  assignedStaff: z.string().optional(),
})

type FormData = z.infer<typeof schema>

const CITIES = ['Delhi', 'Mumbai', 'Jaipur', 'Bangalore', 'Kolkata', 'Chennai', 'Pune', 'Hyderabad', 'Ahmedabad', 'Lucknow']
const PKG_TYPES = ['Document', 'Small Parcel', 'Medium Parcel', 'Large Parcel', 'Fragile', 'Perishable']
const STATUSES = ['Booked', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered', 'Failed Delivery', 'Returned']

export default function AddShipment() {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { status: 'Booked', packageType: 'Small Parcel', origin: 'Delhi' }
  })

  const onSubmit = (data: FormData) => {
    const awb = `TRK${Math.floor(5000000 + Math.random() * 999999)}`
    alert(`Shipment created! AWB: ${awb}\n\nIn production this would save to the database.\n\nData: ${JSON.stringify(data, null, 2)}`)
    navigate('/shipments')
  }

  const Field = ({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {children}
      {error && <p className="text-xs text-trackon-red mt-1">{error}</p>}
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/shipments')} className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <ArrowLeft size={18} className="text-gray-600" />
        </button>
        <h2 className="text-lg font-semibold text-gray-800">Create New Shipment</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Sender */}
        <div className="card p-5">
          <h3 className="font-semibold text-gray-700 mb-4 text-sm uppercase tracking-wide text-trackon-orange">Sender Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Sender Name" error={errors.senderName?.message}>
              <input {...register('senderName')} className="input-field" placeholder="Full name" />
            </Field>
            <Field label="Sender Phone" error={errors.senderPhone?.message}>
              <input {...register('senderPhone')} className="input-field" placeholder="10-digit mobile" />
            </Field>
          </div>
        </div>

        {/* Receiver */}
        <div className="card p-5">
          <h3 className="font-semibold text-gray-700 mb-4 text-sm uppercase tracking-wide text-trackon-orange">Receiver Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Receiver Name" error={errors.receiverName?.message}>
              <input {...register('receiverName')} className="input-field" placeholder="Full name" />
            </Field>
            <Field label="Receiver Phone" error={errors.receiverPhone?.message}>
              <input {...register('receiverPhone')} className="input-field" placeholder="10-digit mobile" />
            </Field>
          </div>
        </div>

        {/* Shipment Info */}
        <div className="card p-5">
          <h3 className="font-semibold text-gray-700 mb-4 text-sm uppercase tracking-wide text-trackon-orange">Shipment Info</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Origin City" error={errors.origin?.message}>
              <select {...register('origin')} className="input-field">
                {CITIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Destination City" error={errors.destination?.message}>
              <select {...register('destination')} className="input-field">
                <option value="">Select city</option>
                {CITIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Package Type" error={errors.packageType?.message}>
              <select {...register('packageType')} className="input-field">
                {PKG_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Weight (kg)" error={errors.weight?.message}>
              <input {...register('weight')} type="number" step="0.1" min="0.1" className="input-field" placeholder="0.5" />
            </Field>
            <Field label="Status" error={errors.status?.message}>
              <select {...register('status')} className="input-field">
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Assigned Staff (optional)">
              <input {...register('assignedStaff')} className="input-field" placeholder="Staff name" />
            </Field>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => navigate('/shipments')} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            <Save size={16} />
            Create Shipment
          </button>
        </div>
      </form>
    </div>
  )
}
