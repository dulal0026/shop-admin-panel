import type { Metadata } from "next";

import PageHeader from
  "@/components/admin/shared/PageHeader";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "My Profile",
};

export default function AdminProfilePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My Profile"
        description="Manage your administrator profile."
      />

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle>
            Personal Information
          </CardTitle>

          <CardDescription>
            Your administrator account details.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <div
              className="
                grid size-16 place-items-center
                rounded-full bg-primary
                text-xl font-bold
                text-primary-foreground
              "
            >
              AD
            </div>

            <div>
              <p className="font-semibold">
                Administrator
              </p>

              <p className="text-sm text-muted-foreground">
                Store Administrator
              </p>
            </div>
          </div>

          <dl className="space-y-4">
            <div>
              <dt className="text-sm text-muted-foreground">
                Full Name
              </dt>

              <dd className="mt-1 font-medium">
                Administrator
              </dd>
            </div>

            <div>
              <dt className="text-sm text-muted-foreground">
                Email Address
              </dt>

              <dd className="mt-1 font-medium">
                admin@treeshop.com
              </dd>
            </div>

            <div>
              <dt className="text-sm text-muted-foreground">
                Role
              </dt>

              <dd className="mt-1 font-medium">
                Admin
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}