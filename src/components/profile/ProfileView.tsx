'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { AppLogo } from '@/components/icons/AppLogo';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { deleteAllData, getStorageUsage } from '@/lib/storage/files';
import { site } from '@/lib/site';
import { formatBytes } from '@/lib/utils';

export function ProfileView() {
  const [usage, setUsage] = useState({ fileCount: 0, totalBytes: 0 });
  const [deleting, setDeleting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    setUsage(await getStorageUsage());
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteAllData();
      await load();
      setConfirmOpen(false);
      setSuccessMessage('All local data has been deleted from this browser.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-6 lg:py-8">
      <div className="flex flex-col items-center text-center">
        <AppLogo size="lg" />
        <p className="mt-3 text-sm text-[var(--text-secondary)]">{site.tagline}</p>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-2 rounded-xl bg-white p-4 shadow-sm ring-1 ring-[var(--border)]">
        <Stat label="Files saved" value={String(usage.fileCount)} />
        <Stat label="Storage" value={formatBytes(usage.totalBytes)} />
        <Stat label="Version" value="1.0" />
      </div>

      <nav className="mt-6 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-white">
        <SettingsRow href="/about" label="About Us" />
        <SettingsRow href="/terms" label="Terms & Conditions" />
        <SettingsRow href="/privacy" label="Privacy Policy" />
        <SettingsRow href={`mailto:${site.supportEmail}`} label="Contact Us" external />
        <SettingsRow href={`mailto:${site.supportEmail}`} label="Customer Care" external />
      </nav>

      <div className="mt-8 rounded-xl border border-[var(--border)] bg-white p-5">
        <h2 className="font-bold">Your data on this device</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {site.name} stores files in your browser using IndexedDB and localStorage. Nothing is
          uploaded to our servers.
        </p>

        {successMessage ? (
          <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            {successMessage}
          </p>
        ) : null}

        <button
          type="button"
          onClick={() => {
            setSuccessMessage(null);
            setConfirmOpen(true);
          }}
          disabled={deleting}
          className="mt-4 w-full rounded-xl border border-red-200 bg-red-50 py-3 text-sm font-bold text-red-700 hover:bg-red-100 disabled:opacity-60"
        >
          Delete All Data
        </button>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete all data?"
        message={`This will permanently erase all PDFs, favorites, and history stored by ${site.name} in this browser. This action cannot be undone.`}
        confirmLabel="Yes, delete"
        cancelLabel="No, keep data"
        variant="danger"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => {
          if (!deleting) setConfirmOpen(false);
        }}
      />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <p className="text-sm font-bold text-[var(--primary)]">{value}</p>
      <p className="mt-1 text-[10px] text-[var(--text-secondary)]">{label}</p>
    </div>
  );
}

function SettingsRow({
  href,
  label,
  external,
}: {
  href: string;
  label: string;
  external?: boolean;
}) {
  const className =
    'flex items-center justify-between px-4 py-4 text-sm font-medium hover:bg-[var(--surface-alt)]';
  if (external) {
    return (
      <a href={href} className={className}>
        {label}
        <ChevronRight size={18} aria-hidden />
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {label}
      <ChevronRight size={18} aria-hidden />
    </Link>
  );
}
