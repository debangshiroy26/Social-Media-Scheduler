import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type Direction = 1 | -1;

const digitVariants = {
  enter: (direction: Direction) => ({
    opacity: 0,
    rotateX: direction > 0 ? -88 : 88,
    y: direction > 0 ? "88%" : "-88%",
    filter: "blur(2px)",
  }),
  center: {
    opacity: 1,
    rotateX: 0,
    y: "0%",
    filter: "blur(0px)",
  },
  exit: (direction: Direction) => ({
    opacity: 0,
    rotateX: direction > 0 ? 88 : -88,
    y: direction > 0 ? "-88%" : "88%",
    filter: "blur(2px)",
  }),
};

const formatUsers = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

interface DigitColumnProps {
  character: string;
  direction: Direction;
  index: number;
}

const DigitColumn = ({ character, direction, index }: DigitColumnProps) => {
  const isComma = character === ",";

  return (
    <motion.span
      initial={{
        opacity: 0,
        rotateX: -56,
        y: "52%",
      }}
      animate={{
        opacity: 1,
        rotateX: 0,
        y: "0%",
      }}
      transition={{
        delay: 0.08 + index * 0.035,
        duration: 0.32,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative inline-flex h-[1em] overflow-hidden align-baseline"
      style={{
        perspective: 360,
        width: isComma ? "0.28em" : "0.66em",
      }}
    >
      <AnimatePresence initial={false} mode="popLayout" custom={direction}>
        <motion.span
          key={character}
          custom={direction}
          variants={digitVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.28,
            delay: index * 0.014,
            ease: "easeInOut",
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {character}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
};

interface LiveUsersNowProps {
  users: number;
  direction: Direction;
}

export const LiveUsersNow = ({ users, direction }: LiveUsersNowProps) => {
  const formattedUsers = useMemo(() => formatUsers(users), [users]);
  const characters = useMemo(
    () => Array.from(formattedUsers),
    [formattedUsers],
  );

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center sm:flex-nowrap">
      <span className="relative flex h-2.5 w-2.5 shrink-0">
        <span className="absolute inset-0 rounded-full bg-green-500 opacity-35 animate-ping" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-green-500" />
      </span>

      <span className="text-[clamp(1rem,1.25vw,1.25rem)] font-semibold tracking-[-0.04em] text-fg">
        Live users now:
      </span>

      <span
        className="inline-flex font-mono items-center text-[clamp(1rem,1.25vw,1.25rem)] font-medium tracking-[-0.04em] text-accent"
        aria-label={`Live users ${formattedUsers}`}
      >
        <span
          aria-hidden="true"
          className="flex items-center [font-variant-numeric:tabular-nums]"
        >
          {characters.map((character, index) => (
            <DigitColumn
              key={`${index}-${character === "," ? "comma" : "digit"}`}
              character={character}
              index={index}
              direction={direction}
            />
          ))}
        </span>
      </span>
    </div>
  );
};

const MIN_USERS = 50;
const MAX_USERS = 100;
const INITIAL_USERS = 74;
const UPDATE_INTERVAL_MS = 1800;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export default function LiveUsersCounter() {
  const [{ users, direction }, setState] = useState<{
    users: number;
    direction: Direction;
  }>({
    users: INITIAL_USERS,
    direction: 1,
  });

  useEffect(() => {
    const interval = window.setInterval(() => {
      const nextDirection: Direction = Math.random() > 0.4 ? 1 : -1;
      const magnitude = Math.floor(Math.random() * 4) + 1;
      const delta = nextDirection * magnitude;

      setState((current) => {
        const nextUsers = clamp(current.users + delta, MIN_USERS, MAX_USERS);
        return {
          users: nextUsers,
          direction: nextUsers >= current.users ? 1 : -1,
        };
      });
    }, UPDATE_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, []);

  return <LiveUsersNow users={users} direction={direction} />;
}
