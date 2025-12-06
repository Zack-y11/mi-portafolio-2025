import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const ContactForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es requerido";
    } else if (formData.name.length < 2) {
      newErrors.name = "El nombre debe tener al menos 2 caracteres";
    }

    if (!formData.email.trim()) {
      newErrors.email = "El email es requerido";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Ingresa un email válido";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "El asunto es requerido";
    }

    if (!formData.message.trim()) {
      newErrors.message = "El mensaje es requerido";
    } else if (formData.message.length < 10) {
      newErrors.message = "El mensaje debe tener al menos 10 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: "Error de validación",
        description: "Por favor corrige los errores en el formulario",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: "¡Mensaje enviado!",
      description: "Gracias por contactarme. Te responderé pronto.",
    });

    // Reset form after success
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" });
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div className="space-y-2">
        <label htmlFor="name" className="block text-sm font-medium text-skin-base">
          Nombre completo
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          disabled={isSubmitting}
          className={cn(
            "w-full px-4 py-3 rounded-lg border bg-skin-fill text-skin-base placeholder:text-skin-muted",
            "focus:outline-none focus:ring-2 focus:ring-skin-hue focus:border-transparent",
            "transition-all duration-200",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            errors.name
              ? "border-destructive ring-1 ring-destructive"
              : "border-skin-muted hover:border-skin-hue/50"
          )}
          placeholder="Tu nombre"
        />
        {errors.name && (
          <p className="text-sm text-destructive flex items-center gap-1">
            <AlertCircle size={14} />
            {errors.name}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm font-medium text-skin-base">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          disabled={isSubmitting}
          className={cn(
            "w-full px-4 py-3 rounded-lg border bg-skin-fill text-skin-base placeholder:text-skin-muted",
            "focus:outline-none focus:ring-2 focus:ring-skin-hue focus:border-transparent",
            "transition-all duration-200",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            errors.email
              ? "border-destructive ring-1 ring-destructive"
              : "border-skin-muted hover:border-skin-hue/50"
          )}
          placeholder="tu@email.com"
        />
        {errors.email && (
          <p className="text-sm text-destructive flex items-center gap-1">
            <AlertCircle size={14} />
            {errors.email}
          </p>
        )}
      </div>

      {/* Subject */}
      <div className="space-y-2">
        <label htmlFor="subject" className="block text-sm font-medium text-skin-base">
          Asunto
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          disabled={isSubmitting}
          className={cn(
            "w-full px-4 py-3 rounded-lg border bg-skin-fill text-skin-base placeholder:text-skin-muted",
            "focus:outline-none focus:ring-2 focus:ring-skin-hue focus:border-transparent",
            "transition-all duration-200",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            errors.subject
              ? "border-destructive ring-1 ring-destructive"
              : "border-skin-muted hover:border-skin-hue/50"
          )}
          placeholder="¿De qué quieres hablar?"
        />
        {errors.subject && (
          <p className="text-sm text-destructive flex items-center gap-1">
            <AlertCircle size={14} />
            {errors.subject}
          </p>
        )}
      </div>

      {/* Message */}
      <div className="space-y-2">
        <label htmlFor="message" className="block text-sm font-medium text-skin-base">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          disabled={isSubmitting}
          rows={5}
          className={cn(
            "w-full px-4 py-3 rounded-lg border bg-skin-fill text-skin-base placeholder:text-skin-muted resize-none",
            "focus:outline-none focus:ring-2 focus:ring-skin-hue focus:border-transparent",
            "transition-all duration-200",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            errors.message
              ? "border-destructive ring-1 ring-destructive"
              : "border-skin-muted hover:border-skin-hue/50"
          )}
          placeholder="Cuéntame sobre tu proyecto o idea..."
        />
        {errors.message && (
          <p className="text-sm text-destructive flex items-center gap-1">
            <AlertCircle size={14} />
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting || isSubmitted}
        className={cn(
          "w-full inline-flex items-center justify-center px-6 py-4 rounded-lg bg-skin-button-accent text-skin-inverted hover:bg-skin-button-accent-hover transition-colors font-medium text-base",
          isSubmitted && "bg-green-500 hover:bg-green-500"
        )}
      >
        {isSubmitting ? (
          <>
            <span className="w-5 h-5 border-2 border-skin-inverted/30 border-t-skin-inverted rounded-full animate-spin mr-2" />
            Enviando...
          </>
        ) : isSubmitted ? (
          <>
            <CheckCircle size={20} className="mr-2" />
            ¡Enviado!
          </>
        ) : (
          <>
            <Send size={18} className="mr-2" />
            Enviar mensaje
          </>
        )}
      </button>
    </form>
  );
};

export default ContactForm;
