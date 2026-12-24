import * as Dialog from "@radix-ui/react-dialog";
import { Chat } from "./Chat";
import monster from "@/assets/growth-monster/idle.webp";
import "./growth-monster.css";

export default function GrowthMonster() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="growth-monster-trigger" aria-label="Ask Growth Monster">
        <span className="growth-monster-icon"><img src={monster} alt="" /></span>
        <span className="growth-monster-label">Ask Growth Monster</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="growth-monster-overlay" />
        <Dialog.Content className="growth-monster-panel" aria-describedby={undefined}>
          <Chat />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
