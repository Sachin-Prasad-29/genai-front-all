import type { UserRead } from "../types";

interface Props {
  users: UserRead[];
  activeUserId: number | null;
  onSelect: (id: number) => void;
}

export default function UserSwitcher({ users, activeUserId, onSelect }: Props) {
  if (!users.length) return null;

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">User</span>
      <select
        value={activeUserId ?? ""}
        onChange={(e) => onSelect(Number(e.target.value))}
        className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
      >
        {users.map((u) => (
          <option key={u.id} value={u.id}>
            {u.name}
          </option>
        ))}
      </select>
    </div>
  );
}

