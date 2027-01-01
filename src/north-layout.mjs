// Street looks down -Z. The clock is at X=0. Negative X is north.
export const landing=5.65, upper=10.37
export const stair={north:-97.42,south:-92.85,bay:-4.45,street:-1.60}
export const concertX=-81.3
// Rotate the island's local frame about Y. Preserve handedness and lettering.
export const cafePose=([x,y,z,a,b,c,...tail])=>[-x,y,-z,-a,b,-c,...tail]
