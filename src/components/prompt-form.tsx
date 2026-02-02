"use client";

import {z} from 'zod';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {Wand2, HelpCircle, Code, FileText, BarChart2, Brush} from 'lucide-react';

import {Button} from '@/components/ui/button';
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from '@/components/ui/form';
import {Textarea} from '@/components/ui/textarea';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select';

const formSchema = z.object({
  rawPrompt: z.string().min(10, "Prompt must be at least 10 characters long.").max(20000),
  promptType: z.string({required_error: "Please select a prompt type."}),
  desiredOutputFormat: z.string().optional(),
  tone: z.string().optional(),
});

type PromptFormProps = {
  onSubmit: (data: z.infer<typeof formSchema>) => void;
  isLoading: boolean;
};

const promptTypes = [
  {value: 'General Q&A', label: 'General Q&A', icon: HelpCircle},
  {value: 'Coding', label: 'Coding', icon: Code},
  {value: 'Writing', label: 'Writing', icon: FileText},
  {value: 'Data Analysis', label: 'Data Analysis', icon: BarChart2},
  {value: 'Creative', label: 'Creative', icon: Brush},
];

const outputFormats = ['Bullet points', 'Code', 'Paragraph', 'JSON', 'Markdown'];
const tones = ['Professional', 'Casual', 'Concise', 'Detailed', 'Humorous'];

export function PromptForm({onSubmit, isLoading}: PromptFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      rawPrompt: '',
      promptType: 'General Q&A',
      desiredOutputFormat: '',
      tone: '',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="rawPrompt"
          render={({field}) => (
            <FormItem>
              <FormLabel className="text-lg">Your Prompt</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., Explain machine learning to a 5th grader"
                  className="min-h-[150px] text-base"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <FormField
            control={form.control}
            name="promptType"
            render={({field}) => (
              <FormItem>
                <FormLabel>Prompt Type</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {promptTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex items-center gap-2">
                           <type.icon className="w-4 h-4 text-muted-foreground" />
                           {type.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="desiredOutputFormat"
            render={({field}) => (
              <FormItem>
                <FormLabel>Output Format (Optional)</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="e.g., Bullet points" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {outputFormats.map((format) => (
                      <SelectItem key={format} value={format}>
                        {format}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="tone"
            render={({field}) => (
              <FormItem>
                <FormLabel>Tone (Optional)</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="e.g., Professional" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {tones.map((tone) => (
                      <SelectItem key={tone} value={tone}>
                        {tone}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-center md:justify-start">
          <Button type="submit" disabled={isLoading} size="lg">
            <Wand2 className="mr-2" />
            {isLoading ? 'Refining...' : 'Refine Prompt'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
