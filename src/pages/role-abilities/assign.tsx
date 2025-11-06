import { useEffect, useState } from "react";
import { Box, Button, Typography, TextField, MenuItem } from "@mui/material";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { getRoles } from "../../services/roleService";
import { getAbilities } from "../../services/abilityService";
import { assignAbilitiesToRole } from "../../services/roleAbilityService";
import { useRouter } from "next/router";

export default function AssignAbility() {
  const router = useRouter();
  const [roles, setRoles] = useState<any[]>([]);
  const [abilities, setAbilities] = useState<any[]>([]);
  const [form, setForm] = useState({ roleId: "", abilityId: "" });

  useEffect(() => {
    const load = async () => {
      setRoles(await getRoles());
      setAbilities(await getAbilities());
    };
    load();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await assignAbilitiesToRole(Number(form.roleId), Number(form.abilityId));
    router.push("/role-abilities");
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Assign Ability to Role
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            select
            label="Role"
            value={form.roleId}
            onChange={(e) => setForm({ ...form, roleId: e.target.value })}
            fullWidth
            margin="normal"
            required
          >
            {roles.map((r) => (
              <MenuItem key={r.id} value={r.id}>
                {r.name}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Ability"
            value={form.abilityId}
            onChange={(e) => setForm({ ...form, abilityId: e.target.value })}
            fullWidth
            margin="normal"
            required
          >
            {abilities.map((a) => (
              <MenuItem key={a.id} value={a.id}>
                {a.name}
              </MenuItem>
            ))}
          </TextField>
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Assign
          </Button>
        </form>
      </Box>
    </Box>
  );
}
