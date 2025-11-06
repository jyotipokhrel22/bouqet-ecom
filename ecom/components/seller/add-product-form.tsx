'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { X, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { CREATE_PRODUCT_SCHEMA, ProductValue } from '@/lib/schema';
import { addProduct } from '@/app/action/seller.action';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';

interface AddProductFormProps {
  onClose: () => void;
}

export function AddProductForm({ onClose }: AddProductFormProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const form = useForm<ProductValue>({
    resolver: zodResolver(CREATE_PRODUCT_SCHEMA),
    defaultValues: {
      name: '',
      category: '',
      price: 0,
      quantity: 0,
      condition: '',
      era: '',
      material: '',
      description: '',
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles) return;

    const newFiles = Array.from(selectedFiles);
    const allFiles = [...files, ...newFiles];
    setFiles(allFiles);

    const newPreviews = newFiles.map((file) => URL.createObjectURL(file));
    setPreviews((prev) => [...prev, ...newPreviews]);
  };

  const handleRemoveImage = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
    setPreviews(previews.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: ProductValue) => {
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, String(value ?? ''));
      });
      files.forEach((file) => formData.append('files', file));

      const res = await addProduct(formData);
      if (!res.success) {
        toast.error(res.message);
        return;
      }

      toast.success('Product added successfully');
      onClose();
    } catch {
      toast.error('Something went wrong. Please try again.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      className='bg-card border border-border rounded-lg p-6 shadow-sm'
    >
      {/* Header */}
      <div className='flex items-center justify-between mb-6'>
        <h3 className='font-serif text-2xl font-bold text-foreground'>
          Add New Product
        </h3>
        <Button variant='ghost' size='icon' onClick={onClose}>
          <X className='w-5 h-5' />
        </Button>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {/* Name */}
            <FormField
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Name *</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder='e.g., Vintage Clock' />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Category */}
            <FormField
              control={form.control}
              name='category'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category *</FormLabel>
                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger>
                        <SelectValue placeholder='Select category' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='furniture'>Furniture</SelectItem>
                        <SelectItem value='ceramics'>Ceramics</SelectItem>
                        <SelectItem value='jewelry'>Jewelry</SelectItem>
                        <SelectItem value='textiles'>Textiles</SelectItem>
                        <SelectItem value='decor'>Decor</SelectItem>
                        <SelectItem value='other'>Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Price */}
            <FormField
              control={form.control}
              name='price'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price ($) *</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type='number'
                      placeholder='0.00'
                      onChange={(e) => field.onChange(e.target.valueAsNumber)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Quantity */}
            <FormField
              control={form.control}
              name='quantity'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quantity *</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type='number'
                      placeholder='0'
                      onChange={(e) => field.onChange(e.target.valueAsNumber)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Condition */}
            <FormField
              control={form.control}
              name='condition'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Condition *</FormLabel>
                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger>
                        <SelectValue placeholder='Select condition' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='excellent'>Excellent</SelectItem>
                        <SelectItem value='good'>Good</SelectItem>
                        <SelectItem value='fair'>Fair</SelectItem>
                        <SelectItem value='poor'>Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Era */}
            <FormField
              control={form.control}
              name='era'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Era</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder='e.g., 1920s, Victorian' />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Material */}
            <FormField
              control={form.control}
              name='material'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Material</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder='e.g., Mahogany, Porcelain' />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Image Upload */}
          <div>
            <FormLabel>Upload Images</FormLabel>
            <div className='flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-border rounded-md cursor-pointer hover:border-primary/60 transition'>
              <input
                type='file'
                accept='image/*'
                multiple
                onChange={handleImageChange}
                className='hidden'
                id='imageUpload'
              />
              <label
                htmlFor='imageUpload'
                className='flex flex-col items-center cursor-pointer'
              >
                <ImageIcon className='w-10 h-10 text-muted-foreground mb-2' />
                <span className='text-sm text-muted-foreground'>
                  Click to upload or drag and drop
                </span>
              </label>
            </div>

            {previews.length > 0 && (
              <div className='mt-4 grid grid-cols-3 md:grid-cols-4 gap-3'>
                {previews.map((src, idx) => (
                  <div
                    key={idx}
                    className='relative w-full h-24 rounded-md overflow-hidden border'
                  >
                    <img
                      src={src}
                      alt={`Preview ${idx + 1}`}
                      className='object-cover w-full h-full'
                    />
                    <button
                      type='button'
                      onClick={() => handleRemoveImage(idx)}
                      className='absolute top-1 right-1 bg-black/60 text-white rounded-full p-1 hover:bg-black'
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <FormField
            control={form.control}
            name='description'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description *</FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    placeholder='Describe your product in detail...'
                    rows={4}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Buttons */}
          <div className='flex justify-end gap-3 pt-2'>
            <Button variant='outline' type='button' onClick={onClose}>
              Cancel
            </Button>
            <Button type='submit'>Add Product</Button>
          </div>
        </form>
      </Form>
    </motion.div>
  );
}
