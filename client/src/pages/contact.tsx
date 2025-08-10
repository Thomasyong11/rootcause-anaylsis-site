import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Clock } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  business: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    business: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      toast({
        title: "Message sent!",
        description: "Thank you for your message! We'll get back to you within 24 hours.",
      });
      setFormData({
        name: "",
        email: "",
        business: "",
        service: "",
        message: "",
      });
      setErrors({});
    }
  };

  const handleInputChange = (field: keyof FormData) => (value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "hello@rootcauseanalyzers.com",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Ontario, Canada",
    },
    {
      icon: Clock,
      title: "Response Time",
      value: "Within 24 hours",
    },
  ];

  const pricing = [
    { service: "Hourly Consulting", price: "$150/hr" },
    { service: "Dashboard Projects", price: "$2,500+" },
    { service: "Monthly Reports", price: "$500/mo" },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl sm:text-4xl font-oswald font-bold mb-6">
            Get Started Today
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Ready to turn your data into actionable insights? Let's discuss how we can help your business.
          </p>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full mt-6"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Card className="glass-card p-8 rounded-2xl" data-testid="card-contact-form">
              <CardContent className="p-0">
                <h3 className="text-xl font-oswald font-semibold mb-6">
                  Send us a message
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6" data-testid="form-contact">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name")(e.target.value)}
                      className={`mt-2 ${errors.name ? "border-red-500" : ""}`}
                      data-testid="input-name"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1" data-testid="error-name">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email")(e.target.value)}
                      className={`mt-2 ${errors.email ? "border-red-500" : ""}`}
                      data-testid="input-email"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1" data-testid="error-email">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="business">Business Name</Label>
                    <Input
                      id="business"
                      type="text"
                      value={formData.business}
                      onChange={(e) => handleInputChange("business")(e.target.value)}
                      className="mt-2"
                      data-testid="input-business"
                    />
                  </div>

                  <div>
                    <Label htmlFor="service">Service Interest</Label>
                    <Select value={formData.service} onValueChange={handleInputChange("service")} data-testid="select-service">
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select a service..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kpi-definition">KPI Definition</SelectItem>
                        <SelectItem value="custom-dashboards">Custom Dashboards</SelectItem>
                        <SelectItem value="monthly-insights">Monthly Insights</SelectItem>
                        <SelectItem value="general-inquiry">General Inquiry</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleInputChange("message")(e.target.value)}
                      placeholder="Tell us about your business and analytics needs..."
                      className={`mt-2 ${errors.message ? "border-red-500" : ""}`}
                      data-testid="input-message"
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1" data-testid="error-message">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full gradient-bg text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:scale-105 transition-all duration-300"
                    data-testid="button-send-message"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="glass-card p-8 rounded-2xl" data-testid="card-contact-info">
                <CardContent className="p-0">
                  <h3 className="text-xl font-oswald font-semibold mb-6">
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    {contactInfo.map((info, index) => {
                      const Icon = info.icon;
                      return (
                        <div
                          key={info.title}
                          className="flex items-center space-x-4"
                          data-testid={`info-${info.title.toLowerCase()}`}
                        >
                          <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-medium">{info.title}</p>
                            <p className="text-gray-600 dark:text-gray-300">
                              {info.value}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Pricing Models */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Card className="glass-card p-8 rounded-2xl" data-testid="card-pricing">
                <CardContent className="p-0">
                  <h3 className="text-xl font-oswald font-semibold mb-6">
                    Pricing Models
                  </h3>
                  <div className="space-y-4">
                    {pricing.map((item, index) => (
                      <div
                        key={item.service}
                        className="flex justify-between items-center"
                        data-testid={`pricing-${item.service.toLowerCase().replace(' ', '-')}`}
                      >
                        <span className="text-gray-600 dark:text-gray-300">
                          {item.service}
                        </span>
                        <span className="font-semibold text-sky-600">
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
