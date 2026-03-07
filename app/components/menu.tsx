import { Button } from '@/components/ui/button';
import { CardAction, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { SearchFilters } from '@/types/search.types';
import { useState } from 'react';

type MenuProps = {
  onSearch: (filters: SearchFilters) => void;
  onClickPanel: () => void;
};

const Menu = ({ onSearch, onClickPanel }: MenuProps) => {
  const [filters, setFilters] = useState<SearchFilters>({
    nombre: '',
    apellido: '',
  });

  const handleSearch = () => {
    onSearch(filters);
  };

  return (
    <CardHeader className='flex'>
      <Input
        className='w-44'
        placeholder='Nombre'
        value={filters.nombre}
        onChange={(e) =>
          setFilters((prev) => ({
            ...prev,
            nombre: e.target.value,
          }))
        }
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleSearch();
        }}
      />
      <Input
        className='w-44'
        placeholder='Apellido'
        value={filters.apellido}
        onChange={(e) =>
          setFilters((prev) => ({
            ...prev,
            apellido: e.target.value,
          }))
        }
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleSearch();
        }}
      />
      <Select value='3'>
        <SelectTrigger className='w-full max-w-48'>
          <SelectValue placeholder='Seleccionar Edificio' />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>Edificios</SelectLabel>

            <SelectItem key='3' value='3'>
              mandioca
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Select value='3'>
        <SelectTrigger className='w-full max-w-48'>
          <SelectValue placeholder='Seleccionar Edificio' />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>Edificios</SelectLabel>

            <SelectItem key='3' value='3'>
              mandioca
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Select value='3'>
        <SelectTrigger className='w-full max-w-48'>
          <SelectValue placeholder='Seleccionar Edificio' />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectLabel>Edificios</SelectLabel>

            <SelectItem key='3' value='3'>
              mandioca
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <CardAction>
        <Button onClick={handleSearch} className='me-3'>
          Buscar
        </Button>
        <Button onClick={() => onClickPanel()}>Panel</Button>
      </CardAction>
    </CardHeader>
  );
};

export default Menu;
