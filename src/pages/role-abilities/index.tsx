import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Typography,
} from "@mui/material";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { getRoles } from "../../services/roleService";
import {
  getRoleAbilities,
  assignAbilitiesToRole,
  removeAbilityFromRole,
} from "../../services/roleAbilityService";

export default function RoleAbilitiesPage() {
  const [roles, setRoles] = useState<any[]>([]);
  const [roleAbilities, setRoleAbilities] = useState<any[]>([]);

  const loadRoles = async () => {
    setRoles(await getRoles());
    setRoleAbilities(await getRoleAbilities());
  };

  useEffect(() => {
    loadRoles();
  }, []);

  const handleRemove = async (roleId: number, abilityId: number) => {
    await removeAbilityFromRole(roleId, abilityId);
    loadRoles();
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Role Abilities
        </Typography>
        <Button
          href="/role-abilities/assign"
          variant="contained"
          sx={{ mb: 2 }}
        >
          Assign Ability
        </Button>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Role</TableCell>
              <TableCell>Abilities</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {roles.map((role) => {
              const abilities = roleAbilities.filter(
                (ra) => ra.roleId === role.id
              );
              return (
                <TableRow key={role.id}>
                  <TableCell>{role.name}</TableCell>
                  <TableCell>
                    {abilities.map((a) => a.ability?.name).join(", ")}
                  </TableCell>
                  <TableCell>
                    {abilities.map((a) => (
                      <Button
                        key={a.abilityId}
                        onClick={() => handleRemove(role.id, a.abilityId)}
                        size="small"
                        color="error"
                      >
                        Remove {a.ability?.name}
                      </Button>
                    ))}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
}
