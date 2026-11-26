import type { Meta, StoryObj } from "@storybook/react-vite";
import { PasswordGate } from "@/shared/ui/password-gate";
import { Heading, Text } from "@/shared/ui/typography";

function FakeCaseStudy() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 p-10">
      <Text variant="eyebrow">Senior Product Designer</Text>
      <Heading level="display">I gently untangle years of UX debt in complex products.</Heading>
      <Text variant="intro">
        How a new B2B product went from a business case to a shipped MVP, and what
        the design system had to become along the way.
      </Text>
      <div className="aspect-video rounded-xl bg-muted" />
    </div>
  );
}

const meta = {
  title: "Shared/PasswordGate",
  component: PasswordGate,
  parameters: { layout: "fullscreen" },
  args: { children: <FakeCaseStudy /> },
} satisfies Meta<typeof PasswordGate>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Locked: Story = {};
export const WrongPassword: Story = { args: { error: "Wrong login or password" } };
export const Unlocked: Story = { args: { locked: false } };
