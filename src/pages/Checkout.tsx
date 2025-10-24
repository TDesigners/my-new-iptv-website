import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { siteConfig } from '@/config/site';
import plansData from '@/data/plans.json';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { sendOrderConfirmationEmail } from '@/lib/emailService'; // Import email service

interface Plan {
  id: string;
  name: string;
  duration: string;
  price: number;
}

const CheckoutPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const selectedPlanId = queryParams.get('plan');

  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [country, setCountry] = useState('');
  const [deviceType, setDeviceType] = useState('');
  const [macId, setMacId] = useState('');
  const [subscriptionType, setSubscriptionType] = useState('new'); // 'new' or 'renewal'

  useEffect(() => {
    if (selectedPlanId) {
      const plan = plansData.find(p => p.id === selectedPlanId);
      if (plan) {
        setSelectedPlan(plan);
      } else {
        // Redirect to plans page if plan not found
        navigate('/plans');
      }
    } else {
      // Redirect to plans page if no plan selected
      navigate('/plans');
    }
  }, [selectedPlanId, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for payment processing and email automation
    console.log("Submitting order:", {
      selectedPlan,
      fullName,
      email,
      whatsapp,
      country,
      deviceType,
      macId,
      subscriptionType,
    });
    // Simulate successful checkout and send email
    if (selectedPlan) {
      sendOrderConfirmationEmail({
        fullName,
        email,
        planName: selectedPlan.name,
        duration: selectedPlan.duration,
        price: selectedPlan.price,
      }).then(() => {
        alert("Your order has been placed successfully! A confirmation email will be sent shortly.");
        navigate('/confirmation'); // Redirect to a confirmation page
      });
    } else {
      alert("Error: No plan selected.");
    }
  };

  const pageTitle = `Checkout - ${siteConfig.name}`;
  const pageDescription = "Complete your IPTV subscription by filling out your details and choosing a payment method.";
  const pageUrl = `${siteConfig.seo.openGraph.url}/checkout`;

  if (!selectedPlan) {
    return null; // Or a loading spinner
  }

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={pageUrl} />
        {/* OpenGraph Meta Tags */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        {siteConfig.seo.openGraph.images.map((image, index) => (
          <meta key={index} property="og:image" content={image.url} />
        ))}
        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content={siteConfig.seo.twitter.card} />
        <meta name="twitter:site" content={siteConfig.seo.twitter.site} />
        <meta name="twitter:creator" content={siteConfig.seo.twitter.creator} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Helmet>
      <div className="container mx-auto px-4 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-accent mb-12">Complete Your Order</h1>
        <div className="flex flex-col lg:flex-row gap-12">
          <Card className="flex-grow bg-gray-800 border-gray-700 shadow-xl p-8">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-accent mb-6">Customer Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="fullName" className="text-gray-300">Full Name</Label>
                  <Input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="mt-2 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-accent focus:ring-accent"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-gray-300">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="mt-2 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-accent focus:ring-accent"
                  />
                </div>
                <div>
                  <Label htmlFor="whatsapp" className="text-gray-300">WhatsApp Number</Label>
                  <Input
                    id="whatsapp"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+1234567890"
                    className="mt-2 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-accent focus:ring-accent"
                  />
                </div>
                <div>
                  <Label htmlFor="country" className="text-gray-300">Country</Label>
                  <Input
                    id="country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                    className="mt-2 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-accent focus:ring-accent"
                  />
                </div>
                <div>
                  <Label htmlFor="deviceType" className="text-gray-300">Device Type</Label>
                  <Select onValueChange={setDeviceType} value={deviceType} required>
                    <SelectTrigger className="w-full mt-2 bg-gray-700 border-gray-600 text-white focus:border-accent focus:ring-accent">
                      <SelectValue placeholder="Select your device type" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-700 text-white border-gray-600">
                      <SelectItem value="smart-tv">Smart TV (Samsung, LG, Sony)</SelectItem>
                      <SelectItem value="android-box">Android Box</SelectItem>
                      <SelectItem value="fire-stick">Amazon Fire Stick</SelectItem>
                      <SelectItem value="ios-device">iOS Device (iPhone, iPad)</SelectItem>
                      <SelectItem value="android-device">Android Device (Phone, Tablet)</SelectItem>
                      <SelectItem value="mag-box">MAG Box</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="macId" className="text-gray-300">MAC ID of IPTV Box/Device (Optional)</Label>
                  <Input
                    id="macId"
                    type="text"
                    value={macId}
                    onChange={(e) => setMacId(e.target.value)}
                    placeholder="e.g., 00:1A:79:XX:XX:XX"
                    className="mt-2 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-accent focus:ring-accent"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-300">Subscription Type</Label>
                  <RadioGroup value={subscriptionType} onValueChange={setSubscriptionType} className="flex space-x-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="new" id="new-sub" className="text-accent border-gray-600" />
                      <Label htmlFor="new-sub" className="text-gray-300">New Subscription</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="renewal" id="renewal-sub" className="text-accent border-gray-600" />
                      <Label htmlFor="renewal-sub" className="text-gray-300">Renewal</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="pt-6">
                  <h3 className="text-xl font-bold text-accent mb-4">Payment Information (Placeholder)</h3>
                  <p className="text-gray-400">
                    Integration with Stripe or PayPal will be available here.
                    For now, this is a placeholder for future payment gateway integration.
                  </p>
                  <Textarea
                    placeholder="Enter payment details (e.g., card number, expiry, CVC) - Placeholder only"
                    className="mt-4 bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-accent focus:ring-accent"
                    rows={4}
                  />
                </div>

                <Button type="submit" variant="premium" size="lg" className="w-full py-3 text-lg mt-8">
                  Place Order
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="lg:w-1/3 bg-gray-800 border-gray-700 shadow-xl p-8 sticky top-4">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-accent mb-6">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-gray-300">
                <span>Plan:</span>
                <span className="font-semibold">{selectedPlan.name}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Duration:</span>
                <span className="font-semibold">{selectedPlan.duration}</span>
              </div>
              <div className="flex justify-between text-gray-300 text-xl font-bold border-t border-gray-700 pt-4 mt-4">
                <span>Total:</span>
                <span className="text-accent">${selectedPlan.price.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter className="pt-6 text-gray-400 text-sm">
              Your payment will be processed securely. This is a placeholder for actual payment integration.
            </CardFooter>
          </Card>
        </div>
      </div>
    </>
  );
};

export default CheckoutPage;