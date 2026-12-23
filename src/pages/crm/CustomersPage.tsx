import React, { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Download, Mail, MapPin, Phone, Plus, Search, Users } from 'lucide-react';
import { type NewCustomerInput, useCustomerStore } from '../../store/useCustomerStore';
import type { CustomerStatus } from '../../types/customer';
import { exportCustomersToCsv } from '../../utils/csvCustomers';
import { CustomerProfileDrawer } from '../../components/crm/CustomerProfileDrawer';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';

const STATUS_OPTIONS: CustomerStatus[] = ['Active', 'Onboarding', 'VIP', 'At Risk'];

export const CustomersPage: React.FC = () => {
  const customers = useCustomerStore((s) => s.customers);
  const addCustomer = useCustomerStore((s) => s.addCustomer);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | CustomerStatus>('All');
  const [ownerFilter, setOwnerFilter] = useState<string>('All');
  const [industryFilter, setIndustryFilter] = useState<string>('All');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewCustomerInput>({
    defaultValues: {
      status: 'Active',
      accountOwner: 'Riya Sharma',
      lifetimeValue: 10000,
    },
  });

  const industries = useMemo(
    () => Array.from(new Set(customers.map((c) => c.industry))),
    [customers]
  );

  const owners = useMemo(
    () => Array.from(new Set(customers.map((c) => c.accountOwner))),
    [customers]
  );

  const filteredCustomers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return customers.filter((c) => {
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      if (ownerFilter !== 'All' && c.accountOwner !== ownerFilter) return false;
      if (industryFilter !== 'All' && c.industry !== industryFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.address.city.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [customers, searchQuery, statusFilter, ownerFilter, industryFilter]);

  const selectedCustomer = useMemo(
    () => customers.find((c) => c.id === selectedCustomerId) || null,
    [customers, selectedCustomerId]
  );

  const onCreateCustomer = (data: NewCustomerInput) => {
    addCustomer(data);
    reset();
    setAddOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
            Customer Management
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {filteredCustomers.length} of {customers.length} customer accounts · Click any profile
            for contacts, address, invoices, and files.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportCustomersToCsv(filteredCustomers)}
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
          <Button variant="primary" size="md" onClick={() => setAddOpen(true)}>
            <Plus className="h-4 w-4" />
            Add Customer
          </Button>
        </div>
      </div>

      {/* Search & Filters */}
      <Card className="p-4">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search company, contact, city, or tags..."
              className="w-full rounded-full border border-neutral-200 bg-neutral-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-neutral-950 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 md:col-span-7">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | CustomerStatus)}
              className="rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 outline-none focus:border-neutral-950 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            <select
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value)}
              className="rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 outline-none focus:border-neutral-950 cursor-pointer"
            >
              <option value="All">All Industries</option>
              {industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>

            <select
              value={ownerFilter}
              onChange={(e) => setOwnerFilter(e.target.value)}
              className="rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-semibold text-neutral-700 outline-none focus:border-neutral-950 cursor-pointer"
            >
              <option value="All">All Owners</option>
              {owners.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Customer Cards Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {filteredCustomers.map((c) => {
          const primary = c.contacts.find((cp) => cp.isPrimary) || c.contacts[0];
          return (
            <Card
              key={c.id}
              hover
              className="cursor-pointer p-6"
            >
              <div onClick={() => setSelectedCustomerId(c.id)}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-extrabold text-neutral-950">{c.company}</h2>
                    <p className="text-xs font-medium text-neutral-500">
                      {c.industry} · {c.contacts.length} contact
                      {c.contacts.length > 1 ? 's' : ''}
                    </p>
                  </div>
                  <Badge
                    variant={
                      c.status === 'VIP'
                        ? 'yellow'
                        : c.status === 'Active'
                        ? 'green'
                        : c.status === 'At Risk'
                        ? 'orange'
                        : 'default'
                    }
                  >
                    {c.status}
                  </Badge>
                </div>

                <div className="mt-4 grid gap-2 text-xs text-neutral-600 sm:grid-cols-2">
                  <div className="inline-flex items-center gap-2 truncate">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                    <span className="truncate">{primary?.email}</span>
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                    <span>{primary?.phone}</span>
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                    <span>
                      {c.address.city}, {c.address.country}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <Users className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
                    <span>Owner: {c.accountOwner}</span>
                  </div>
                </div>

                {c.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#FEF8E2] px-2.5 py-0.5 text-[11px] font-semibold text-neutral-900"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4 text-xs">
                  <div>
                    <span className="text-neutral-400">Lifetime Value: </span>
                    <span className="font-extrabold text-neutral-950">
                      ${c.lifetimeValue.toLocaleString()}
                    </span>
                  </div>
                  <span className="font-semibold text-orange-600">Open Profile →</span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredCustomers.length === 0 && (
        <Card className="py-12 text-center text-sm text-neutral-500">
          No customer accounts match your filters.
        </Card>
      )}

      {/* Customer Profile Slide-Over Drawer */}
      <CustomerProfileDrawer
        customer={selectedCustomer}
        onClose={() => setSelectedCustomerId(null)}
      />

      {/* Add Customer Modal */}
      <Modal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Customer Account"
        subtitle="Create a new customer profile in your local workspace."
      >
        <form onSubmit={handleSubmit(onCreateCustomer)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">
                Company Name
              </label>
              <input
                {...register('company', { required: 'Required' })}
                placeholder="e.g. Acme Corp"
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
              />
              {errors.company && (
                <span className="text-xs text-orange-600">{errors.company.message}</span>
              )}
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">
                Primary Contact Name
              </label>
              <input
                {...register('name', { required: 'Required' })}
                placeholder="e.g. Maya Singh"
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">Email</label>
              <input
                type="email"
                {...register('email', { required: 'Required' })}
                placeholder="maya@acme.com"
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">Phone</label>
              <input
                {...register('phone', { required: 'Required' })}
                placeholder="+1 415 555 0199"
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">Industry</label>
              <input
                {...register('industry', { required: 'Required' })}
                placeholder="SaaS"
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">Status</label>
              <select
                {...register('status')}
                className="w-full rounded-xl border border-neutral-200 px-3 py-2.5 text-sm outline-none focus:border-neutral-950"
              >
                {STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">
                Lifetime Value ($)
              </label>
              <input
                type="number"
                {...register('lifetimeValue')}
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">City</label>
              <input
                {...register('city')}
                placeholder="Austin"
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">Country</label>
              <input
                {...register('country')}
                placeholder="United States"
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-neutral-600">Owner</label>
              <input
                {...register('accountOwner')}
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-neutral-950"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="ghost" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Customer
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
