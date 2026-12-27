import { Fragment } from 'react';
import { formatName } from '../../../utils/formatPokemon';
import styles from './TypePlate.module.scss';

export const TypePlate = ({ types }: { types: string[] }) => (
  <p className={styles.plate} data-multiple={types.length > 1 || undefined}>
    {types.map((type, index) => (
      <Fragment key={type}>
        {index > 0 && <span className={styles.separator}>◆</span>}
        <span>{formatName(type)}</span>
      </Fragment>
    ))}
  </p>
);
