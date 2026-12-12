export function toPublicCourierProfile(
  profile: Record<string, unknown>,
  verified: boolean
): Record<string, unknown> {
  const services = Array.isArray(profile.serviciiOferite)
    ? profile.serviciiOferite.filter((service): service is string => typeof service === 'string')
    : [];

  return {
    firma: typeof profile.firma === 'string' ? profile.firma : '',
    profileImage: typeof profile.profileImage === 'string' ? profile.profileImage : '',
    serviciiOferite: services,
    nrLivrari: typeof profile.nrLivrari === 'number' ? profile.nrLivrari : 0,
    verified,
  };
}
