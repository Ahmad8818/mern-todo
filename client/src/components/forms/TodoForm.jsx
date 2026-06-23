// import { useForm } from 'react-hook-form';
// import { useEffect, useState } from 'react';
// import { Upload, X, Loader2 } from 'lucide-react';
// import { Input, Textarea, Select } from '../ui/Input.jsx';
// import { Button } from '../ui/Button.jsx';
// import { uploadApi } from '../../api/uploadApi';
// import { toast } from 'react-toastify';

// export function TodoForm({ defaultValues, onSubmit, submitLabel = 'Save', loading }) {
//   const {
//     register,
//     handleSubmit,
//     setValue,
//     watch,
//     formState: { errors },
//     reset,
//   } = useForm({
//     defaultValues: {
//       title: '',
//       description: '',
//       priority: 'medium',
//       status: 'pending',
//       image: '',
//       imagePublicId: '',
//       ...defaultValues,
//     },
//   });

//   useEffect(() => {
//     if (defaultValues) reset({ ...defaultValues });
//   }, [defaultValues, reset]);

//   const [uploading, setUploading] = useState(false);
//   const image = watch('image');
//   const imagePublicId = watch('imagePublicId');

//   const handleFile = async (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     setUploading(true);
//     try {
//       const res = await uploadApi.upload(file);
//       // If replacing, delete old (non-blocking)
//       if (imagePublicId) uploadApi.remove(imagePublicId).catch(() => {});
//       setValue('image', res.data.url, { shouldDirty: true });
//       setValue('imagePublicId', res.data.publicId, { shouldDirty: true });
//       toast.success('Image uploaded');
//     } catch {/* toast handled by interceptor */}
//     finally {
//       setUploading(false);
//       e.target.value = '';
//     }
//   };

//   const removeImage = async () => {
//     if (imagePublicId) uploadApi.remove(imagePublicId).catch(() => {});
//     setValue('image', '');
//     setValue('imagePublicId', '');
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//       <div>
//         <label className="text-xs uppercase tracking-wider text-slate-500 mb-1.5 block">Title</label>
//         <Input
//           placeholder="Ship the new homepage…"
//           {...register('title', { required: 'Title is required', maxLength: { value: 200, message: 'Max 200 chars' } })}
//         />
//         {errors.title && <p className="mt-1 text-xs text-rose-500">{errors.title.message}</p>}
//       </div>

//       <div>
//         <label className="text-xs uppercase tracking-wider text-slate-500 mb-1.5 block">Description</label>
//         <Textarea rows={4} placeholder="Add some context…" {...register('description', { maxLength: 2000 })} />
//       </div>

//       <div className="grid grid-cols-2 gap-3">
//         <div>
//           <label className="text-xs uppercase tracking-wider text-slate-500 mb-1.5 block">Priority</label>
//           <Select className="w-full" {...register('priority')}>
//             <option value="low">Low</option>
//             <option value="medium">Medium</option>
//             <option value="high">High</option>
//           </Select>
//         </div>
//         <div>
//           <label className="text-xs uppercase tracking-wider text-slate-500 mb-1.5 block">Status</label>
//           <Select className="w-full" {...register('status')}>
//             <option value="pending">Pending</option>
//             <option value="completed">Completed</option>
//           </Select>
//         </div>
//       </div>

//       <div>
//         <label className="text-xs uppercase tracking-wider text-slate-500 mb-1.5 block">Image</label>
//         {image ? (
//           <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
//             <img src={image} alt="Preview" className="w-full max-h-56 object-cover" />
//             <button
//               type="button"
//               onClick={removeImage}
//               className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-900/80 text-white hover:bg-rose-600"
//             >
//               <X className="w-4 h-4" />
//             </button>
//           </div>
//         ) : (
//           <label className="flex flex-col items-center justify-center gap-2 cursor-pointer border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 hover:border-brand-400 hover:bg-brand-50/40 dark:hover:bg-brand-500/5 transition">
//             {uploading ? <Loader2 className="w-6 h-6 animate-spin text-brand-500" /> : <Upload className="w-6 h-6 text-slate-400" />}
//             <span className="text-sm text-slate-500">{uploading ? 'Uploading…' : 'Click to upload (max 5MB)'}</span>
//             <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
//           </label>
//         )}
//       </div>

//       <div className="pt-2 flex justify-end gap-2">
//         <Button type="submit" disabled={loading || uploading}>
//           {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
//           {submitLabel}
//         </Button>
//       </div>
//     </form>
//   );
// }



import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';
import { Input, Textarea, Select } from '../ui/Input.jsx';
import { Button } from '../ui/Button.jsx';
import { uploadApi } from '../../api/uploadApi';
import { toast } from 'react-toastify';

export function TodoForm({ defaultValues, onSubmit, submitLabel = 'Save', loading }) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      title: '',
      description: '',
      priority: 'medium',
      status: 'pending',
      image: '',
      imagePublicId: '',
      ...defaultValues,
    },
  });

  useEffect(() => {
    if (defaultValues) reset({ ...defaultValues });
  }, [defaultValues, reset]);

  const [uploading, setUploading] = useState(false);
  const image = watch('image');
  const imagePublicId = watch('imagePublicId');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const res = await uploadApi.upload(file);

      if (imagePublicId) uploadApi.remove(imagePublicId).catch(() => {});

      setValue('image', res.data.url, { shouldDirty: true });
      setValue('imagePublicId', res.data.publicId, { shouldDirty: true });
      toast.success('Image uploaded');
    } catch {
      // toast handled by interceptor
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const removeImage = async () => {
    if (imagePublicId) uploadApi.remove(imagePublicId).catch(() => {});
    setValue('image', '');
    setValue('imagePublicId', '');
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-h-[80vh] overflow-y-auto scrollbar-hide pr-1 space-y-5 rounded-2xl bg-white dark:bg-slate-900 p-5 shadow-lg border border-slate-200/70 dark:border-slate-700"
       style={{
    scrollbarWidth: 'none',
    msOverflowStyle: 'none',
  }}
    >
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Todo Details</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Add your task information below.
        </p>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Title
        </label>
        <Input
          placeholder="Ship the new homepage…"
          className="w-full rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          {...register('title', {
            required: 'Title is required',
            maxLength: { value: 200, message: 'Max 200 chars' },
          })}
        />
        {errors.title && (
          <p className="text-xs text-rose-500">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Description
        </label>
        <Textarea
          rows={4}
          placeholder="Add some context…"
          className="w-full rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 resize-none"
          {...register('description', { maxLength: 2000 })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-2">
          <label className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Priority
          </label>
          <Select
            className="w-full rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            {...register('priority')}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Status
          </label>
          <Select
            className="w-full rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            {...register('status')}
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Image
        </label>

        {image ? (
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
            <img
              src={image}
              alt="Preview"
              className="w-full max-h-60 object-cover"
            />
            <button
              type="button"
              onClick={removeImage}
              className="absolute right-3 top-3 inline-flex items-center justify-center rounded-xl bg-slate-900/85 p-2 text-white transition hover:bg-rose-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-brand-400 hover:bg-brand-50/50 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-brand-500/5">
            {uploading ? (
              <Loader2 className="h-7 w-7 animate-spin text-brand-500" />
            ) : (
              <Upload className="h-7 w-7 text-slate-400" />
            )}
            <span className="text-sm text-slate-500 dark:text-slate-400">
              {uploading ? 'Uploading…' : 'Click to upload (max 5MB)'}
            </span>
            <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
          </label>
        )}
      </div>

      <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
        <Button
          type="submit"
          disabled={loading || uploading}
          className="min-w-28 rounded-xl px-5 py-2.5"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}