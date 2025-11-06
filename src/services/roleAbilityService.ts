import api from "../utils/api";

export const getRoleAbilities = async () =>
  (await api.get("/role-abilities")).data;
export const getAbilitiesForRole = async (roleId: number) =>
  (await api.get(`/role-abilities/role/${roleId}`)).data;
export const assignAbilitiesToRole = async (
  dataOrRoleId: any,
  maybeAbilityId?: number
) => {
  const payload =
    typeof dataOrRoleId === "object"
      ? dataOrRoleId
      : { roleId: dataOrRoleId, abilityId: maybeAbilityId };
  return (await api.post(`/role-abilities`, payload)).data;
};
// Note: backend may not have a delete route; this attempts a conventional endpoint.
export const removeAbilityFromRole = async (
  roleId: number,
  abilityId: number
) => (await api.delete(`/role-abilities/${roleId}/${abilityId}`)).data;
