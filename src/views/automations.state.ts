import { ruleWords as words } from "@/content/widgets/automations";
import { usePick } from "@/lib/behaviour";
import { shown } from "@/lib/ui";

/** Build one rule and see the message it sends. */
export function useRule() {
  const when = usePick();
  const wait = usePick();
  const then = usePick();
  const event = words.events[when.on];
  const action = words.actions[then.on];
  return {
    isWhen: when.is,
    pickWhen: when.pick,
    isWait: wait.is,
    pickWait: wait.pick,
    isThen: then.is,
    pickThen: then.pick,
    when: event.name,
    wait: words.waits[wait.on],
    then: action.name,
    label: words.out + words.waits[wait.on],
    who: event.who,
    message: event.messages[then.on],
    stop: event.stop,
    show: (kind: string) => shown(action.kind === kind),
  };
}
