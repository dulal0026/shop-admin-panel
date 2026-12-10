import { Suspense } from "react";
import { connection } from "next/server";

import PageHeader from "@/components/admin/shared/PageHeader";
import { customers } from "@/data/customers";
import { getCustomerStatistics } from "@/lib/customer-statistics";
import { formatNumber } from "@/lib/formatters";

import CustomerStats from "./CustomerStats";
import CustomerStatusOverview from "./CustomerStatusOverview";
import CustomerTable from "./CustomerTable";

async function CustomerSummary() {
  // Read the clock after a request arrives so the UTC month never comes from the build.
  await connection();
  const statistics = getCustomerStatistics(customers);

  return (
    <>
      <CustomerStats statistics={statistics} />
      <CustomerStatusOverview statistics={statistics} />
    </>
  );
}

export default function CustomersView() {
  return (
    <div className="min-w-0 space-y-6">
      <PageHeader title="Customers" description="Manage customer accounts and activity." />

      <Suspense fallback={<p role="status" className="text-sm text-muted-foreground">Loading customer statistics…</p>}>
        <div className="space-y-6">
          <CustomerSummary />
        </div>
      </Suspense>

      <section aria-labelledby="customer-directory-heading" className="min-w-0 space-y-4">
        <div>
          <h2 id="customer-directory-heading" className="text-lg font-semibold text-foreground">
            Customer Directory
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">Showing {formatNumber(customers.length)} customers</p>
        </div>
        <CustomerTable customers={customers} />
      </section>
    </div>
  );
}
