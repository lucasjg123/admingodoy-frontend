import { CardFooter } from '@/components/ui/card';
import { formatShortDate, formatMoney } from '@/lib/formats';
import { Expensa } from '@/lib/schemas/expensa.schema';

const ExpensaFooter = ({ expensa }: { expensa: Expensa }) => {
  return (
    <CardFooter className='flex-col gap-2 items-start'>
      <p>
        1 Vto.{' '}
        {formatShortDate(
          expensa.departamentos.edificios.gastoscomunes?.vto1_gc
        )}
        : ${formatMoney(expensa.vto1_exp)}
      </p>
      <p>
        2 Vto.{' '}
        {formatShortDate(
          expensa.departamentos.edificios.gastoscomunes?.vto2_gc
        )}
        : ${formatMoney(expensa.vto2_exp)}
      </p>
    </CardFooter>
  );
};

export default ExpensaFooter;
