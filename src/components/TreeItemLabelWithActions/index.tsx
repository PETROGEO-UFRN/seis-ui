import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useDebounce } from "use-debounce"
import IconButton from "@mui/material/IconButton";
import type { IconButtonProps } from "@mui/material/IconButton";
import DriveFileRenameOutlineRoundedIcon from '@mui/icons-material/DriveFileRenameOutlineRounded';

import DeleteButton from "../DeleteButton";
import {
  Container,
  StretchedLink,
  ActionsBox,
  CustomTextField,
  ReadOnlyLabel,
} from "./styles"

interface ILabelContentProps {
  labelText: string
  icon?: ReactNode
  href?: string
  ExtraActions?: ReactNode
  onRemove?(): void
  onUpdate?(newName: string): void
  actionsColor?: IconButtonProps["color"]
}

export default function TreeItemLabelWithActions({
  labelText,
  icon,
  href,
  ExtraActions,
  onRemove,
  onUpdate,
  actionsColor = "primary",
}: ILabelContentProps) {
  const [isLoadingUpdate, setIsLoadingUpdate] = useState(false)
  const [labelTextEditing, setLabelTextEditing] = useState(labelText)
  const [labelTextDebounced] = useDebounce(labelTextEditing, 1500)

  useEffect(() => {
    setIsLoadingUpdate(true)
  }, [labelTextEditing])

  useEffect(() => {
    if (onUpdate && labelTextDebounced !== labelText)
      onUpdate(labelTextDebounced)
    setIsLoadingUpdate(false)
  }, [labelTextDebounced])

  return (
    <Container>
      {href && <StretchedLink href={href} />}
      {icon}
      {/* *** the text field only exists to rename; without onUpdate the label is plain text */}
      {onUpdate ? (
        <CustomTextField
          id={`label-${labelText}`}
          type="text"
          size="small"
          value={labelTextEditing}
          $isLoadingUpdate={isLoadingUpdate}

          onChange={(event) => setLabelTextEditing(event.target.value)}
          onKeyDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
          }}
        />
      ) : (
        <ReadOnlyLabel>{labelText}</ReadOnlyLabel>
      )}

      <ActionsBox>
        {ExtraActions && ExtraActions}
        {onUpdate && (
          <IconButton
            size="small"
            color={actionsColor}
            onClick={(event) => event.stopPropagation()}
            component="label"
            htmlFor={`label-${labelText}`}
            sx={{ zIndex: 1000 }}
          >
            <DriveFileRenameOutlineRoundedIcon
              fontSize="small"
            />
          </IconButton>
        )}
        {onRemove && (
          <DeleteButton
            size="small"
            onRemove={onRemove}
          />
        )}
      </ActionsBox>
    </Container>
  )
}
