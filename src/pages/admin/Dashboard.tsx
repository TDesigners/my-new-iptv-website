import React from 'react';
import { Helmet } from 'react-helmet';
import { siteConfig } from '@/config/site';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Download } from 'lucide-react';

// Placeholder data for customers
const customers = [
  { id: '1', name: 'John Doe', plan: 'Annual Access', renewalDate: '2026-10-24', email: 'john.doe@example.com' },
  { id: '2', name: 'Jane Smith', plan: '3 Months Access', renewalDate: '2026-01-24', email: 'jane.smith@example.com' },
  { id: '3', name: 'Peter Jones', plan: 'Monthly Access', renewalDate: '2025-11-24', email: 'peter.jones@example.com' },
  { id: '4', name: 'Alice Brown', plan: '6 Months Access', renewalDate: '2026-04-24', email: 'alice.brown@example.com' },
];

const AdminDashboardPage: React.FC = () => {
  const pageTitle = `Admin Dashboard - ${siteConfig.name}`;
  const pageDescription = "Admin dashboard for managing IPTV customers, plans, and renewal dates.";
  const pageUrl = `${siteConfig.seo.openGraph.url}/admin/dashboard`;

  const exportCustomersToCSV = () => {
    const headers = ["ID", "Name", "Plan", "Renewal Date", "Email"];
    const rows = customers.map(c => [c.id, c.name, c.plan, c.renewalDate, c.email]);
    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", "customers.csv");
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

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
      <div className="container mx-auto px-4 py-16 md:py-24 text-foreground">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-accent mb-12">Admin Dashboard</h1>
        <Card className="bg-gray-800 border-gray-700 shadow-xl p-8">
          <CardHeader className="flex flex-row justify-between items-center">
            <CardTitle className="text-2xl font-bold text-accent">Customer List</CardTitle>
            <Button onClick={exportCustomersToCSV} variant="premium" className="flex items-center gap-2">
              <Download className="h-4 w-4" /> Export to CSV
            </Button>
          </CardHeader>
          <CardContent className="mt-6">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-gray-700">
                    <TableHead className="text-gray-400">ID</TableHead>
                    <TableHead className="text-gray-400">Name</TableHead>
                    <TableHead className="text-gray-400">Plan</TableHead>
                    <TableHead className="text-gray-400">Renewal Date</TableHead>
                    <TableHead className="text-gray-400">Email</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customers.map((customer) => (
                    <TableRow key={customer.id} className="border-gray-700 hover:bg-gray-700/50">
                      <TableCell className="font-medium">{customer.id}</TableCell>
                      <TableCell>{customer.name}</TableCell>
                      <TableCell>{customer.plan}</TableCell>
                      <TableCell>{customer.renewalDate}</TableCell>
                      <TableCell>{customer.email}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default AdminDashboardPage;