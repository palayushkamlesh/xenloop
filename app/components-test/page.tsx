
"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import StickyCallButton from "@/components/layout/StickyCallButton";

export default function ComponentsTestPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-12">
      <div className="mx-auto max-w-3xl space-y-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Xenloop Components Test
        </h1>

        <section className="rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold">Button Components</h2>

          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="outline">Outline Button</Button>
          </div>
        </section>

        <section className="rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold">Input Components</h2>

          <div className="space-y-4">
            <Input
              label="Full Name"
              placeholder="Enter your name"
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="Enter your email"
            />
          </div>
        </section>

        <section className="rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-semibold">Modal Component</h2>

          <Button onClick={() => setIsModalOpen(true)}>
            Open Modal
          </Button>

          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title="Welcome to Xenloop"
          >
            <p className="text-gray-600">
              Your Modal component is working!
            </p>
          </Modal>
        </section>
      </div>

      <StickyCallButton phoneNumber="REPLACE_WITH_PHONE_NUMBER" />
    </main>
  );
}
