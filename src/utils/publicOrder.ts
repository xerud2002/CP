const publicFields = [
  'uid_client',
  'orderNumber',
  'serviciu',
  'status',
  'createdAt',
  'timestamp',
  'tara_ridicare',
  'judet_ridicare',
  'tara_livrare',
  'judet_livrare',
  'tip_programare',
  'data_ridicare',
  'data_ridicare_end',
  'greutate',
  'lungime',
  'latime',
  'inaltime',
  'cantitate',
  'tip_vehicul',
  'tip_animal',
  'echipa_necesara',
  'optiuni',
  'tip_ofertanti',
  'max_oferte',
  'archived',
  'dismissedBy',
] as const;

export function toPublicOrder(order: Record<string, unknown>): Record<string, unknown> {
  const data: Record<string, unknown> = {
    uid_client: order.uid_client,
    status: order.status || 'noua',
    archived: order.archived === true,
  };

  for (const field of publicFields) {
    const value = order[field];
    if (value !== undefined) data[field] = value;
  }

  return data;
}
