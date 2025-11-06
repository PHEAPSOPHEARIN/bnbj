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
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { getAbilities, deleteAbility } from "../../services/abilityService";

export default function AbilitiesPage() {
  const [abilities, setAbilities] = useState<any[]>([]);

  const loadAbilities = async () => {
    const data = await getAbilities();
    setAbilities(data);
  };

  useEffect(() => {
    loadAbilities();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure?")) {
      await deleteAbility(id);
      loadAbilities();
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Navbar />
        <Typography variant="h4" gutterBottom>
          Abilities
        </Typography>
        <Button href="/abilities/create" variant="contained" sx={{ mb: 2 }}>
          Add Ability
        </Button>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {abilities.map((a) => (
              <TableRow key={a.id}>
                <TableCell>{a.name}</TableCell>
                <TableCell>{a.description}</TableCell>
                <TableCell>
                  <IconButton href={`/abilities/edit/${a.id}`}>
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(a.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
}
