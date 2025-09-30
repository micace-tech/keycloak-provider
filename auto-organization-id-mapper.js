/**
 * Keycloak Script Mapper: Tự động lấy ID của Organization mà người dùng là thành viên.
 */
var organizationMemberships = user.getOrganizationMemberships();
var organizationId = null;

if (organizationMemberships && !organizationMemberships.isEmpty()) {
  var firstMembership = organizationMemberships.findFirst().orElse(null);
  if (firstMembership) {
    var organization = firstMembership.getOrganization();
    organizationId = organization.getId();
  }
}

if (organizationId) {
  token.setOtherClaim('organization_id', organizationId);
}